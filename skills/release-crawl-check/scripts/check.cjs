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

function inspections(raw) {
  let data;
  try { data = JSON.parse(raw); } catch { reject('Invalid JSON. Use saved URL Inspection responses.'); }
  if (Array.isArray(data)) return data;
  if (record(data) && ('inspectionResult' in data || 'error' in data)) return [data];
  if (!record(data) || !Object.keys(data).every(key => /^https?:\/\/[^/\s]+/i.test(key))) {
    reject('Expected a response, an array of responses or a URL-to-response map.');
  }
  return Object.values(data);
}

function readStatus(row, label) {
  const status = row?.inspectionResult?.indexStatusResult;
  if (!record(status) || !Object.keys(status).length || row.error != null) {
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
    const group = stamp === null ? 'missingTime' : instant(stamp,label) < cutoff ? 'beforeRelease' : 'sinceRelease';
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
module.exports = {summarize};
