// Crawlmark | Run getDates in a private spreadsheet. No triggers or web app.
// The URLs tab contains your Search Console property in A1 and page URLs from A2.
function getDates() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const input = book.getSheetByName('URLs');
  if (!input) throw Error('Name the input tab URLs. Put the property in A1 and page URLs below it.');
  const size = input.getLastRow();
  if (size < 2 || size > 201 || input.getLastColumn() !== 1) {
    throw Error('Use column A only. Put the property in A1 and 1 to 200 URLs below it.');
  }
  const range = input.getRange(1, 1, size, 1);
  if (range.getFormulas().some(row => row[0])) throw Error('Paste plain values without formulas.');
  const [siteUrl, ...urls] = range.getDisplayValues().map(row => row[0].trim());
  validateList_(siteUrl, urls);
  const token = ScriptApp.getOAuthToken();
  const rows = [['URL', 'Last crawl']];
  // Check access on one URL before spending more of the property's daily quota.
  for (let i = 0; i < urls.length;) {
    const part = urls.slice(i, i + (i ? 10 : 1));
    let responses;
    try {
      responses = UrlFetchApp.fetchAll(part.map(inspectionUrl => ({
        url: 'https://searchconsole.googleapis.com/v1/urlInspection/index:inspect',
        method: 'post', contentType: 'application/json',
        headers: {Authorization: 'Bearer ' + token},
        payload: JSON.stringify({siteUrl, inspectionUrl}),
        followRedirects: false, muteHttpExceptions: true
      })));
    } catch (_) {
      throw Error('Could not reach Search Console. Check the script permissions and try again later.');
    }
    if (responses.length !== part.length) throw Error('Incomplete response. No report created.');
    responses.forEach((response, j) => rows.push([part[j], crawlDate_(response, i + j + 2)]));
    i += part.length;
  }
  // A separate, timestamped tab preserves earlier checks and the exact addresses sent.
  const stamp = new Date().toISOString().replace(/:/g, '-');
  const output = book.insertSheet('Crawls ' + stamp);
  output.getRange(1, 1, rows.length, 2).setNumberFormat('@').setValues(rows);
  output.setFrozenRows(1);
  output.setColumnWidth(1, 420);
  output.setColumnWidth(2, 255);
}

function validateList_(site, urls) {
  // Apps Script V8 does not provide the browser URL class. Accept common DNS names
  // and simple paths only. Reject ambiguous paths instead of rewriting addresses.
  const domain = site.startsWith('sc-domain:') ? site.slice(10) : '';
  const validHost = host => host.length <= 253 && host.includes('.') &&
    host.split('.').every(label => /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label));
  function parse(value, row) {
    const m = /^(https?:\/\/)([a-z0-9.-]+)(\/[^\s\\?#<>"\u0000-\u001f\u007f-\u009f]*)?$/.exec(value);
    if (!m || value.length > 2048 || !validHost(m[2]) || /%(?![0-9a-f]{2})|\p{C}/iu.test(value) ||
        /(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)|%(?:2f|5c)/i.test(value)) {
      throw Error('A' + row + ' needs a plain HTTP or HTTPS URL with a lowercase host, no query or fragment.');
    }
    return {host:m[2], key:m[1] + m[2] + (m[3] || '/')};
  }
  if (domain ? !validHost(domain) : !site.endsWith('/')) {
    throw Error('A1 needs sc-domain:example.org or a URL prefix ending in /.');
  }
  if (!domain) parse(site, 1);
  const seen = new Map();
  urls.forEach((value, i) => {
    const cell = 'A' + (i+2);
    const {host, key} = parse(value, i+2);
    if (domain ? host !== domain && !host.endsWith('.' + domain) : !key.startsWith(site)) {
      throw Error(cell + ' is outside the property in A1.');
    }
    if (seen.has(key)) throw Error(cell + ' repeats ' + seen.get(key) + '. Keep one row per URL.');
    seen.set(key, cell);
  });
}

function crawlDate_(response, row) {
  const code = response.getResponseCode();
  const prefix = 'A' + row + ' · ';
  if (code !== 200) {
    const tip = code === 401 || code === 403 ? 'Check property access, API activation and script permissions.' :
      code === 429 ? 'Check the inspection quota and try later.' : 'Check the property and try later.';
    throw Error(prefix + 'Search Console returned HTTP ' + code + '. ' + tip);
  }
  const invalid = () => Error(prefix + 'Incomplete inspection. No report created.');
  let data;
  try { data = JSON.parse(response.getContentText()); } catch (_) { throw invalid(); }
  const result = data?.inspectionResult?.indexStatusResult;
  if (data?.error || !result || ![result.verdict, result.coverageState, result.lastCrawlTime]
      .some(value => typeof value === 'string' && value.trim())) throw invalid();
  const date = result.lastCrawlTime;
  if (date === undefined) return '-';
  if (typeof date !== 'string' || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{1,9})?Z$/.test(date) ||
      !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0,19) !== date.slice(0,19) ||
      Date.parse(date) > Date.now()) throw invalid();
  return date;
}
