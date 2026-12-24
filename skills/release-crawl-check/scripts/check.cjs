'use strict';
// Crawlmark · local inspection summaries, Node.js 22+. No dependencies or network.
const fs = require('node:fs');

class InputError extends Error {}
const reject = message => { throw new InputError(message); };
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);

// Preserve fractional seconds without silently rolling invalid dates into the next month.
function instant(stamp, label) {
  const fail = () => reject(label + ' needs an ISO date and time with Z or a numeric offset.');
  if (typeof stamp !== 'string') fail();
  const m = /^(\d{4}-\d\d-\d\d)T(\d\d):(\d\d)(?::(\d\d)(?:\.(\d{1,9}))?)?(Z|[+-](\d\d):(\d\d))$/.exec(stamp);
  if (!m) fail();
  const [,day,h,min,s='00',frac='',zone,zh='00',zm='00'] = m;
  const utc = Date.parse(day + 'T' + h + ':' + min + ':' + s + 'Z');
  if (!Number.isFinite(utc) || new Date(utc).toISOString().slice(0,10) !== day ||
      +h>23 || +min>59 || +s>59 || +zh>14 || +zm>59 || (+zh===14 && +zm)) fail();
  const offset = (+zh*60 + +zm) * (zone.startsWith('-') ? -1 : 1);
  const ns = BigInt(utc - offset*60000) * 1000000n + BigInt(frac.padEnd(9,'0'));
  if (ns > BigInt(Date.now())*1000000n) reject(label + ' is in the future. Check the time zone.');
  return ns;
}

// JSON.parse keeps only the final value of a repeated key. After it validates
// syntax, walk the original strings so a later retry cannot hide an API error.
function parseSavedJSON(raw, fail=reject) {
  let data;
  try { data = JSON.parse(raw); } catch { return fail('Invalid JSON. Use UTF-8 JSON for saved inspections.'); }
  const objects=[];
  for (let i=0;i<raw.length;i++) {
    if (raw[i]==='{') objects.push(new Set());
    else if (raw[i]==='}') objects.pop();
    else if (raw[i]==='"') {
      const start=i;
      while (++i<raw.length && raw[i]!=='"') {
        if (raw[i]==='\\') i++;
      }
      let next=i+1;
      while (/\s/.test(raw[next])) next++;
      if (raw[next]!==':') continue;
      const key=JSON.parse(raw.slice(start,i+1));
      const seen=objects.at(-1);
      if (seen.has(key)) return fail('Duplicate JSON key. Keep one result per URL and one value per field.');
      seen.add(key);
    }
  }
  return data;
}

function inspectionAddress(value, label) {
  const url = typeof value === 'string' && /^https?:\/\/[^/]/i.test(value) &&
    !/[\s\\#]/.test(value) && URL.parse(value);
  if (!url || url.username || url.password) reject(label+' needs an HTTP or HTTPS inspection URL without credentials or fragments.');
  return url.href;
}

function inspections(raw) {
  const data=parseSavedJSON(raw);
  const single=record(data) && ('inspectionResult' in data || 'error' in data);
  if (!record(data) && !Array.isArray(data)) reject('Expected a response, an array of responses or a URL-to-response map.');
  if (!single && record(data) && 'rowCount' in data && Array.isArray(data.data)) {
    reject('This JSON is a batch table. Use raw URL Inspection responses, or resolve any errors and save lastCrawlTime as a headerless .tsv with a dash for a missing date.');
  }
  // A formatted last_crawled value can omit the seconds or the entire time.
  // Identify these summaries before treating field names as URL map keys.
  const shortened = row => record(row) && 'last_crawled' in row && !('inspectionResult' in row);
  if (!single && (shortened(data) || (Array.isArray(data) && data.some(shortened)) ||
      (record(data) && Array.isArray(data.results) && data.results.some(shortened)))) {
    reject('This inspection summary can omit times. Resolve API errors first. For exact timing use the saved Google response with lastCrawlTime. For calendar dates only, use Paste rows in the browser checker with the source time zone.');
  }
  const keys=record(data) && !single ? Object.keys(data) : null;
  const rows=keys ? Object.values(data) : single ? [data] : data;
  if (rows.length>200) reject('Use 1 to 200 checks from one release.');
  // Only an explicit inspected address identifies a page. Multiple pages may
  // share a canonical URL or even an identical inspection result.
  const seen=new Map();
  rows.forEach((row,i)=>{
    const label='Row '+(i+1);
    let url=keys && inspectionAddress(keys[i],label);
    // google-search-console-cli inspect-batch calls the requested address "url".
    for (const field of ['inspectionUrl','url']) {
      if (!record(row) || !Object.hasOwn(row,field)) continue;
      const stated=inspectionAddress(row[field],label);
      if (url && url!==stated) reject(label+' has a different '+field+' from its other inspection address.');
      url=stated;
    }
    if (!url) return;
    if (seen.has(url)) reject(label+' repeats the inspection URL from row '+seen.get(url)+'. Keep one result per URL.');
    seen.set(url,i+1);
  });
  return rows;
}

function readStatus(row, label) {
  const status = row?.inspectionResult?.indexStatusResult;
  if (!record(status) || !Object.keys(status).length || row.error != null ||
      row.inspectionResult.error != null || status.error != null) {
    reject(label + ' has no usable inspection. Check for an API error before retrying.');
  }
  const {verdict, lastCrawlTime} = status;
  const flag = verdict === 'PASS' ? 'indexed' : ['NEUTRAL','FAIL'].includes(verdict) ? 'outside' : 'unknown';
  return [lastCrawlTime ?? null, flag];
}

function readLine(row, label) {
  const cells = row.split('\t').map(s => s.trim());
  const [stamp, value=''] = cells;
  const flags = new Map([['yes','indexed'],['no','outside'],['','unknown'],['unknown','unknown']]);
  const flag = flags.get(value.toLowerCase());
  if (cells.length>2 || !flag || !stamp) reject(label + ' needs a timestamp or dash and optional tab-separated Yes, No or Unknown.');
  if (/^(?:\d{1,2}\s+[a-z]{3,9}|[a-z]{3,9}\s+\d{1,2},)\s+\d{4}\b/i.test(stamp))
    reject(label + ' needs an ISO timestamp with Z or a numeric offset. For a local date, use Paste rows in the browser and select the source time zone.');
  return [stamp === '-' ? null : stamp, flag];
}

function summarize(release, raw, json) {
  const cutoff = instant(release, 'Release');
  const rows = json ? inspections(raw) : raw.replace(/\r\n?/g,'\n').replace(/\n$/,'').split('\n');
  if (rows.length<1 || rows.length>200) reject('Use 1 to 200 checks from one release.');
  const counts = () => ({total:0, indexed:0, outside:0, unknown:0});
  const groups = {sinceRelease:counts(), beforeRelease:counts(), missingTime:counts()};
  const review = {recentOutsideIndex:[], recentUnknownStatus:[], earlierVisit:[], noCrawlDate:[]};
  rows.forEach((row,i) => {
    const label = 'Row ' + (i+1);
    const [stamp,flag] = json ? readStatus(row,label) : readLine(row,label);
    const crawl = stamp === null ? null : instant(stamp,label);
    if (crawl !== null && crawl < cutoff && cutoff-crawl < 60000000000n &&
        /T\d\d:\d\d(?:Z|[+-]\d\d:\d\d)$/.test(stamp))
      reject(label+' needs seconds to compare a visit in the release minute. Use the full saved lastCrawlTime or check the shortened time with Paste rows in the browser.');
    const group = crawl === null ? 'missingTime' : crawl < cutoff ? 'beforeRelease' : 'sinceRelease';
    groups[group].total++;
    groups[group][flag]++;
    if (group==='missingTime') review.noCrawlDate.push(i+1);
    else if (group==='beforeRelease') review.earlierVisit.push(i+1);
    else if (flag==='outside') review.recentOutsideIndex.push(i+1);
    else if (flag==='unknown') review.recentUnknownStatus.push(i+1);
  });
  return {checks:rows.length, ...groups, review};
}

function run(args) {
  if (args.length===1 && args[0]==='--demo') return {
    fictional:true, release:'2024-09-02T14:00:00Z',
    ...summarize('2024-09-02T14:00:00Z','2024-09-02T11:30:00Z\tYes\n2024-09-03T09:00:00Z\tNo\n-\tUnknown',false)
  };
  const [release,file] = args;
  if (args.length!==2 || !/\.(json|tsv)$/i.test(file) || /^[\\/]{2}|^[a-z]+:\/\//i.test(file)) {
    reject('Use node check.cjs --demo or node check.cjs RELEASE_TIME LOCAL_FILE.json (or .tsv).');
  }
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size>8*1024*1024) reject('Choose a regular local file of at most 8 MiB.');
  const data = new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(file));
  return summarize(release, data, /\.json$/i.test(file));
}

if (require.main===module) {
  try { console.log(JSON.stringify(run(process.argv.slice(2)),null,2)); }
  catch (e) {
    console.error(e instanceof InputError ? e.message : 'Could not read the selected file. Check its path, permissions and UTF-8 encoding.');
    process.exitCode = 1;
  }
}
module.exports = {summarize,parseSavedJSON};
