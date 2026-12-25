# Release Crawl Check

**Did Google revisit your page after deployment?** An indexed page can still show a visit from before the change.

[Check one page](https://crawlmark.firebaseapp.com/check.html) · [Check three pages together](https://crawlmark.firebaseapp.com/check.html#three-pages) · [See a five-page example](https://crawlmark.firebaseapp.com/)

Use the time the change went live. In Google Search Console, open **URL Inspection → Page indexing → Crawl** and copy **Last crawl** from the saved result. Check both time zones, then choose **Check crawl times**. If Google shows no date, choose **No date**.

Crawlmark compares the times in your browser. No URL, file or sign-in required. It doesn't request indexing.

| What you have | Where to start |
| --- | --- |
| A Page indexing export | [Match up to 200 changed URLs against 1,000 export rows](https://crawlmark.firebaseapp.com/check.html#match-export) · [Example](#check-an-export-from-search-console) |
| URLs but no dates | [Collect Last crawl in Google Sheets](get-dates/) with your Search Console access · [Export index results](get-dates/#compare-index-results) |
| Saved inspections | [Run locally with Node, Codex or Claude Code](#run-from-a-project-folder) |
| A release ticket | [Copy the checklist](#copy-this-checklist-into-a-release-issue) · [Find the deployment time](#which-deployment-counts-for-each-page) |
| A client waiting for an update | [Preview a draft for your release](https://crawlmark.firebaseapp.com/client-report.html#own) · [Compare reporting options](#reporting-to-a-client) |

[Which of four indexed pages needed a recheck?](#which-page-still-needed-a-recheck) · [Share private feedback](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor)

### Would you report five new indexed pages or two?

In this [fictional weekly client report](https://crawlmark.firebaseapp.com/client-report.html), the indexed total goes from 44 to 49. Only two previously tracked pages gained indexed status. Another three appeared in the new spreadsheet with an indexed result. [Would you sign off on a 90% indexing target?](https://crawlmark.firebaseapp.com/client-report.html#target) The answer depends on which pages the client included.

[Explore the 56 pages](https://crawlmark.firebaseapp.com/#client-example) and choose **Compare snapshots** to see the 51 URLs in both checks. Open **Client brief** to preview the update. No sign-in or files needed.

[Download both sample CSVs](https://crawlmark.firebaseapp.com/client-report.html#try) and open **Compare these files in Google Sheets**. I included a formula for all 56 rows. Look for **Gained** on articles 45 and 46.

Already have two spreadsheets? [Compare your own lists in Crawlmark](https://crawlmark.firebaseapp.com/lists.html). From each check, paste two adjacent columns, **URL** and **Indexed**, without headings. Use Yes/No or true/false. Leave missing results blank. The comparison runs in your browser and accepts up to 200 pages per list.

For a full dashboard report, keep the original CSV headers.

**Compare two saved checks of one release** · [Download the CSV templates](https://crawlmark.firebaseapp.com/client-report.html#try). To try your own pages, [replace the sample rows](https://crawlmark.firebaseapp.com/client-report.html#own) in both files. Keep them on your device.

1. In the [dashboard](https://crawlmark.firebaseapp.com/), choose **Import report**, select the **latest** CSV and click **Open report**.
2. Choose **Compare snapshots** and select the **earlier** CSV. A second import would replace your latest report.
3. Close the comparison and open **Client brief**. Under **What changed**, the sample should say “51 pages matched”.

For just the timing, use [Screaming Frog’s Search Console tab](#from-screaming-frog-seo-spider), [one run from ROAST’s Google Sheet](#one-run-from-roasts-google-sheet) or a [bulk Excel export](#from-a-bulk-url-inspection-spreadsheet).

If an inspection stopped early, [check what you can still tell a client](#did-indexing-improve-or-did-more-inspections-finish) using three totals.

For a quick timing check, open the latest CSV in a spreadsheet and copy **F2:G57**. In [Release Crawl Check](https://crawlmark.firebaseapp.com/check.html), set the release to November 1, 2026 at noon UTC. Choose **Paste rows** and paste both columns. Of the 56 pages, 51 have a crawl since release and five have no recorded date. The total of 49 indexed pages answers a separate question.

**Missing a release time?** [Trace the deployment yourself](#which-deployment-counts-for-each-page) or [ask Ariel to check one open-source docs page for free](https://github.com/ariel-hi/release-crawl-check/issues/new?template=release-time.yml). The GitHub request is public. Use it only for a project you maintain. Keep client work and Search Console data private.

### Reporting to a client

Did the launch meet a 90% target? The [free draft](https://crawlmark.firebaseapp.com/client-report.html#free-email) shows 49 of 56 pages indexed. If the client agreed to measure only the original 51, I’d report **46 of 51 (90.2%)** and list the five additions separately. [Read the email and recheck list](https://crawlmark.firebaseapp.com/client-report.html#weekly).

| What you need | Example and price |
| --- | --- |
| Write the update yourself | [Free editable draft and two CSV templates](https://crawlmark.firebaseapp.com/client-report.html#try) |
| Hand off one migration report | [US$15 once](https://crawlmark.firebaseapp.com/page-with-redirect.html#one-move) for an editable email and recheck list from two checks of up to 50 destinations |
| Hand off weekly client updates | [US$29 per month](https://crawlmark.firebaseapp.com/client-report.html#weekly) for one draft per site each week, up to five sites |

You can edit the free draft and print the brief yourself. If you’d like me to write the update, I’ll need the agreed page numbers, release time and saved inspection results. Keep URLs, client names and account access private. You review and send the email.

[Request a written quote](https://docs.google.com/forms/d/e/1FAIpQLSdMhoQn9yV3ithX8lCDKWLMWQu4Cdwss-ibYYGEUYPXrsYAyA/viewform?usp=publish-editor). Choose a service and leave a work email for one reply. No payment or subscription starts.

### Run from a project folder

The [Release Crawl Check skill](skills/release-crawl-check/SKILL.md) includes a small Node.js 22 script. It reads saved Google Search Console URL Inspection responses or a tab-separated file and prints counts and row numbers. It makes no network requests. No package install needed.

Download or clone this repository. From its root, run the demo, then replace the time and path in the second command with your own.

```sh
node skills/release-crawl-check/scripts/check.cjs --demo
node skills/release-crawl-check/scripts/check.cjs 2026-10-06T12:00:00Z /path/to/inspections.json
```

The demo has three checks. Only row 2 has a visit since release. Row 1 is indexed but has an older visit. Row 3 has no crawl date.

<details>
<summary>Did Google revisit the page after my correction?</summary>

Suppose you changed a title at 09:00 UTC and corrected it at 14:00. At 15:00 you open Search Console. The saved **Last crawl** is 10:00. Does that cover the correction?

For this fictional check, save the single line below in a local file named `visit.tsv`. You can leave out the index result.

```text
2026-10-06T10:00:00Z
```

```sh
node skills/release-crawl-check/scripts/check.cjs 2026-10-06T09:00:00Z visit.tsv
node skills/release-crawl-check/scripts/check.cjs 2026-10-06T14:00:00Z visit.tsv
```

The first run shows `sinceRelease.total` of 1. The second shows `beforeRelease.total` of 1. The visit followed the original edit and predates the correction. I’d wait for a newer visit before evaluating the correction. Neither result tells me which title Google displayed.

For your own page, substitute the two production times and the saved Last crawl. Keep the run labels with your local notes. The JSON summary omits timestamps. With the skill installed, adapt this example prompt to your dates and file.

> Use release-crawl-check with visit.tsv. Compare the same saved visit with the 09:00 and 14:00 UTC deployments on October 6, 2026. Label each result with its cutoff. Tell me whether I can evaluate the correction yet. Keep the file contents private.

</details>

Use one result per changed page. When retrying a failed inspection, replace that entry in your local file. Appending the retry can hide a failure or count one page twice.

For JSON, start with one saved Google response containing `inspectionResult.indexStatusResult`. For several pages, use a map keyed by the requested URL or an array with `inspectionUrl` or `url` on each response. The checker stops on duplicate JSON keys, repeated addresses or conflicting addresses on a single response. It leaves the addresses out of the error message. For anonymous rows, check for duplicates in the source list first.

<details>
<summary>Can I use a saved google-search-console-cli batch?</summary>

[`inspect-batch`](https://github.com/Bin-Huang/google-search-console-cli/blob/ece6022a48fab153618ee5cc5629bfd57a6dad09/src/commands/inspect-batch.ts#L41-L80) puts the requested address in `url`. In Crawlmark I use that address to catch retries. Two different pages can share a Google canonical and still count as two checks.

Use the default JSON array with the command above. The compact format writes separate JSON lines. If the batch reported an API error, replace that row with a successful retry before using the report. Keep the original file private. Row numbers start at 1 in the saved array.

</details>

<details>
<summary>Which gsccli file can I use?</summary>

With [gsccli’s single URL command](https://github.com/yoda-digital/gsccli/blob/ee61255c622edf1cbe2df416478c511932e4edeb/src/commands/inspect/url.ts), the `-f json` option returns the Google response. Give that saved JSON file to the checker.

The [batch command](https://github.com/yoda-digital/gsccli/blob/ee61255c622edf1cbe2df416478c511932e4edeb/src/commands/inspect/batch.ts) produces a table. For a timing check, first resolve any rows with an `error`. Confirm one successful check per changed page. Copy only the `lastCrawlTime` column in the same order to a local `.tsv` file without a header. Keep each time zone. Use a dash for a successful inspection without a date.

For example, save these fictional rows as `visits.tsv`.

```text
2026-10-06T11:59:59Z
2026-10-06T12:15:00Z
-
```

Run `node skills/release-crawl-check/scripts/check.cjs 2026-10-06T12:00:00Z visits.tsv`. Only the second visit came after deployment. All three index statuses are unknown because this file contains dates alone. Keep the source table private to match row numbers later.

</details>

<details>
<summary>Already have a batch_url_inspect result from mcp-server-gsc?</summary>

I use the [per-page results](https://github.com/ahonn/mcp-server-gsc/blob/e167b6364c78bc934d64e4e9beb72a940698b299/src/tools.ts#L294-L360) to check which visits came after an edit. A count of indexed pages alone can’t answer that. I tested this example with simulated batches.

Save just the tool’s `structuredContent` object with `summary` and `results` in a private local JSON file outside the repository. Use pages from one deployment. Save this as `check-batch.cjs` in the repository root, alongside the `skills` folder.

```js
const fs = require('node:fs');
const {parseSavedJSON, summarize} = require('./skills/release-crawl-check/scripts/check.cjs');
const [release, file] = process.argv.slice(2);
try {
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.size > 8 * 1024 * 1024) throw Error();
  const input = new TextDecoder('utf-8', {fatal:true}).decode(fs.readFileSync(file));
  const {summary:s, results, error} = parseSavedJSON(input);
  if (error != null || !Array.isArray(results) || results.length > 100 ||
      s.requested !== results.length || s.inspected !== results.length ||
      s.failed !== 0 || s.skipped !== 0 || s.quotaExceeded !== false) throw Error();
  const rows = results.map(r => {
    if (r.status !== 'ok' || r.error != null || !r.inspectionUrl ||
        !Object.hasOwn(r, 'lastCrawlTime') || !Object.hasOwn(r, 'verdict')) throw Error();
    return {inspectionUrl:r.inspectionUrl, inspectionResult:{indexStatusResult:r}};
  });
  console.log(JSON.stringify(summarize(release, JSON.stringify(rows), true), null, 2));
} catch {
  console.error('Check the release time, local file and batch completeness. Resolve errors, skipped pages and duplicate URLs first.');
  process.exitCode = 1;
}
```

Run `node check-batch.cjs 2026-10-06T12:00:00Z /path/to/batch.json` with your own release time and file. Row numbers follow the saved results, starting at 1. A missing crawl time stays unknown. If Google stopped the batch early, wait for quota and finish the missing inspections before reporting.

[Did you keep the release ticket open?](https://crawlmark.firebaseapp.com/indexed-before-update.html#tracker) I’d like to hear whether your tracker already answered that. Keep the file and addresses private.

</details>

<details>
<summary>Can I use an mcp-gsc inspection?</summary>

For an exact check, use the saved Google response with [`lastCrawlTime`](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult#IndexStatusInspectionResult). In [this version of mcp-gsc](https://github.com/AminForou/mcp-gsc/blob/c14acf58e8e6cf7b825995ede92f95533864e50c/gsc_server.py#L1283-L1356), the single-page view keeps only minutes. A visit at 12:04:29 and another at 12:04:31 both show 12:04. Only the second visit followed a 12:04:30 deployment. The display alone can’t tell you that.

Have only a batch summary? Resolve any errors first. In the [browser checker](https://crawlmark.firebaseapp.com/check.html), choose **Paste rows**. Copy just the `last_crawled` dates in order, without URLs or JSON. Set **Last crawl** to the source time zone. Try these fictional UTC rows with a release at **2026-10-06 12:04:30 UTC**.

```text
2026-10-06
2026-10-06
Never
2026-10-05
2026-10-07
```

Only row 5 is clearly later. Rows 1 and 2 need exact times, row 3 has no date and row 4 is earlier. On your own release, keep that uncertainty in the team update. Never fill in midnight for a missing time.

For the same release, paste `2026-10-06 12:04` with UTC selected. The checker leaves the order open. A full timestamp ending in `12:04:00Z` confirms an earlier crawl. The command and file importer ask for seconds when the missing precision could change the answer.

</details>

To reuse it with an agent, review and copy the whole [skill folder](skills/release-crawl-check) into your project's skills directory. Keep private files out of version control.

| Tool | Copy the folder to | Invoke with |
| --- | --- | --- |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/release-crawl-check/` | `$release-crawl-check` |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/release-crawl-check/` | `/release-crawl-check` |

Give the agent the release time and a local file path. Ask for a two-sentence update and the row numbers to revisit. Your agent can see the prompt, file path and summary. Run the command yourself if those are confidential.

<details>
<summary>Install from GitHub with the Vercel Skills CLI for Codex</summary>

I tested this in a fresh Git project with Node 22. Start in an empty project to avoid overwriting an existing copy. The first command lists the available skills. Review [the instructions](skills/release-crawl-check/SKILL.md) and [the script](skills/release-crawl-check/scripts/check.cjs) before installing.

The [Skills CLI](https://skills.sh/docs/cli) uses install telemetry by default. I turned it off for this test. In PowerShell, run `$env:DISABLE_TELEMETRY='1'` first. In bash or zsh, use `export DISABLE_TELEMETRY=1`.

```sh
npx --yes skills@1.12.2 add ariel-hi/release-crawl-check --list
npx --yes skills@1.12.2 add ariel-hi/release-crawl-check --skill release-crawl-check --agent codex --copy --yes
node .agents/skills/release-crawl-check/scripts/check.cjs --demo
```

The installer downloads the repository’s current version and records the commit in `skills-lock.json`. The fictional demo should show one visit since release, one earlier visit and one missing date. To try your own release, replace `--demo` with the production timestamp and the path to your saved file.

</details>

<details>
<summary>Try the skill in a GitHub Copilot project</summary>

In a clean Git repository, use [GitHub CLI](https://docs.github.com/en/copilot/concepts/customizations/agent-skills) with `gh skill` support. Preview the instructions and [review the Node script](https://github.com/ariel-hi/release-crawl-check/blob/v0.6.2/skills/release-crawl-check/scripts/check.cjs) before installing the project copy.

```sh
gh skill preview ariel-hi/release-crawl-check release-crawl-check@v0.6.2
gh skill install ariel-hi/release-crawl-check release-crawl-check --agent github-copilot --scope project --pin v0.6.2
gh skill list --agent github-copilot --scope project
```

GitHub CLI 2.96 placed the folder under `.agents/skills/`. With Node 22 or later, check the helper locally from the repository root.

```sh
node .agents/skills/release-crawl-check/scripts/check.cjs --demo
```

In this fictional run, row 1 is marked indexed but its last recorded visit predates the release. Row 2 has a newer visit and is outside the index. Row 3 has no crawl date. The demo runs without a model call. For your own check, replace `--demo` with your deployment timestamp and the path to your saved inspection file. Keep the file outside the repository.

</details>

Did you use the report to close a release ticket or decide what to recheck? [Tell us privately](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor). Mention the skill and the decision. Leave out paths, URLs and client data.

<details>
<summary>Keep the last successful report when a job fails</summary>

An API error in even one row stops the checker with exit code 1 and empty output. A valid inspection without a crawl date still counts. In Bash, a pipeline can hide the checker's exit code. Redirecting straight to `report.json` empties that file before the check starts.

For scheduled jobs, save this as `save-report.cjs` in the project root. Run one job at a time. It replaces **report.json** in the working directory only after a successful check. Keep the input in a different file.

```js
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const checker = 'skills/release-crawl-check/scripts/check.cjs';
const args = process.argv.slice(2);
const { resolve } = require('node:path');
if (args.length !== 2 || resolve(args[1]).toLowerCase() === resolve('report.json').toLowerCase()) {
  console.error('Supply a release time and an input file separate from report.json.');
  process.exit(1);
}
const result = spawnSync(process.execPath, [checker, ...args],
  { stdio: ['ignore', 'pipe', 'inherit'] });
if (result.status !== 0 || !result.stdout?.length) process.exit(result.status || 1);
const temp = './report.json.' + require('node:crypto').randomUUID();
fs.writeFileSync(temp, result.stdout, { flag: 'wx', mode: 0o600 });
fs.renameSync(temp, './report.json');
```

```sh
node save-report.cjs 2026-10-06T12:00:00Z /path/to/inspections.json
```

Check the exit code before using the file. After a failure the saved report belongs to an earlier run. Row numbers only identify entries in the original file. Use a stable local identifier to retry the right page in your inspection tool, then rerun the full batch. Keep the mapping private.

</details>

### Work offline

[Download Release-Crawl-Check.html](https://github.com/ariel-hi/release-crawl-check/releases/download/v0.6.2/Release-Crawl-Check.html) and open it with a browser. The file includes the calculator, example, styling and readable source. Save it before going offline. In **Paste rows**, you can include the **Last crawl** label on the line above each date. Check the time zone before comparing. The external guides and feedback links require internet. See the [release notes and checksum](https://github.com/ariel-hi/release-crawl-check/releases/tag/v0.6.2).

Try the three-page example below, then select **Check my release**. The example dates clear and your original time zones return. If you start typing a date or paste rows directly into the example, the checker keeps your new entry, clears the other example data and uses the time zones on screen. Use **Preview team update** to review the text before sharing it. If automatic copying is unavailable for a local file, select and copy the text manually. The checker doesn't store your report when you close the tab.

### One Google crawl, two releases

In our own rollout, Search Console showed the checker as indexed. Google had fetched the page about 14 minutes after launch and 20 minutes before a later report update. We matched the saved response to the earlier HTML using Firebase Hosting records. [Switch between the two releases](https://crawlmark.firebaseapp.com/indexed-before-update.html) to see what a client could reasonably conclude from each.

If you send release updates, try the [free two-release pilot](https://crawlmark.firebaseapp.com/indexed-before-update.html#pilot). Compare the time you spend writing a client update twice, on different deployments. Keep the worksheet and any project details on your own device.

## Try this on your next release

1. Choose a few important pages that changed together. Record when the deployment finished in production, including the time zone.
2. In [Google URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en), open the saved result for each URL. Find **Last crawl** in **Page indexing**. The live test answers a different question.
3. In the checker, choose the time zones and enter the dates. If you have a spreadsheet, select **Paste rows** and copy up to 200 crawl times, with an optional index status column. The checker accepts True/False, Yes/No and Indexed/Not indexed. Leave an unknown status blank.
4. Copy the summary to your release ticket. Recheck after a few days if the latest recorded crawls still predate the release.

### Which pages should I check again?

In [Crawlmark](https://crawlmark.firebaseapp.com/check.html), enter one production release time and choose **Paste rows**. I use these fictional rows for a September 2, 2024 release at 14:00 UTC. Set both time zones to UTC and paste the block below.

```text
URL	Last crawl
https://example.org/guide	2024-09-01
https://example.org/docs	2024-09-03
https://example.org/faq	-
```

Choose **Check crawl times** and filter to pages without a confirmed recrawl. The guide has an older crawl and the FAQ has no date. The docs page has a later crawl. The team update still covers all three pages and leaves out URLs and individual crawl times.

For your own batch, copy up to 200 distinct URLs and saved **Last crawl** dates from a spreadsheet. Add index status in a third column if available. Omit login details, queries and fragments. If a query identifies the page, paste dates alone. Crawlmark compares dates you supply and never visits the pasted pages.

### Worked example

A documentation release finished on September 2 at 14:00 UTC. All dates below are fictional and use UTC.

| Page | Last crawl | In the index? | What to tell the team |
| --- | --- | --- | --- |
| Install | Sep 2, 11:30 | Yes | The latest recorded crawl was before the release. |
| Guides | Sep 3, 09:00 | No | Google crawled after release. Check why the page was excluded. |
| Reference | No date | Unknown | There is no recorded time to compare. |

Choose **Paste rows** and **Try an example** in the [checker](https://crawlmark.firebaseapp.com/check.html) to see these three rows. Choose **Check my release** to keep the paste box open. Check both time zones and enter your own release time. Paste the dates without headers or URLs. A tab separates the optional second column.

```text
2024-09-02T11:30:00Z	Yes
2024-09-03T09:00:00Z	No
-	Unknown
```

For times like `2024-09-03 09:00:00` or `Sep 3, 2024, 9:00:00 AM`, select the source time zone above the rows. Times with a Z or a numeric offset use their own zone. You can also paste `3 Sep 2024, 9:00 am` or `3 September 2024, 09:00:00`. Numeric dates with slashes are ambiguous. Use YYYY-MM-DD instead. Use a dash if the date or time zone is unknown.

### When a spreadsheet shows dates without times

Choose **Paste rows** and set **Last crawl** to the zone the spreadsheet uses. For a September 2 release at 14:00 UTC with dates in UTC, try these four rows.

```text
2024-09-01
2024-09-02
2024-09-03
never
```

Only the September 3 visit clearly followed the release. September 1 was earlier. September 2 stays separate until you have the exact time. The last row has no recorded date. A missing date alone cannot establish whether Google visited.

A timestamp alone cannot establish which version Google saw, whether it indexed the change, or whether rankings improved.

### Which deployment counts for each page?

Suppose a tracker lists two indexed pages. Both have the same last crawl time, but the pages changed in different releases.

| Fictional page | Update went live | Last crawl | What to do |
| --- | --- | --- | --- |
| Docs guide | 09:00 | 10:00 | Google visited after the edit. |
| Product page | 14:00 | 10:00 | Wait for a newer visit. |

**Try it in the [free checker](https://crawlmark.firebaseapp.com/check.html).** Use October 6, 2026 and UTC for both fields. Enter 09:00 for the release and 10:00 for the crawl. Run the check, then change only the release time to 14:00 and run it again. The same visit changes from after the release to before it.

For your own tracker, pick two pages from different releases.

1. Match each exact host and path to the change. A catalog page and a docs page can share a name and ship separately.
2. Find the successful production deployment that included that change. Check a distinctive piece of the new page against the source. If the link to the release is uncertain, leave the cutoff unresolved.
3. For the latest version, group pages by their last relevant deployment and run one check per group. To follow a specific launch, keep its original time. A visit alone can't prove which version Google received.

On one of our sites, 86 pages appeared across 12 releases in a day. Matching each page to its latest change found one recorded visit since that change. Using the first deployment for all pages would have counted five. Using the last would have counted none.

**Stuck on step 2?** [Request a free check of one public docs page](https://github.com/ariel-hi/release-crawl-check/issues/new?template=release-time.yml). Give the public repository, the docs host and path, and a pull request number or a new phrase. I’m Ariel from Crawlmark. I’ll reply on GitHub with a UTC time and supporting links or explain what’s missing. Compare the result with Google’s saved crawl privately. No account access or inspection data needed.

[Which took longer, finding the deployment or checking the crawl?](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) Use the optional text box. Keep URLs and inspection files private.

### Which page still needed a recheck?

All four pages showed **indexed** for three weeks. By the second weekly report, only the docs page still had a crawl date before the release.

The Dota 2 Mod Manager project [changed two homepages, the facts page and the docs list](https://github.com/dota2modmanager/dota2-mod-manager/commit/dec62395a3bd246e25c040e6c5c1113fb2a0e7f6). Its [Cloudflare Pages deployment](https://github.com/dota2modmanager/dota2-mod-manager/actions/runs/42356742254/job/128356363508) finished on **November 7, 2026 at 08:49:07 UTC**. Here’s what the project’s public weekly reports showed for that release.

| Report | Home | Russian home | Facts | Docs | Visited since release |
| --- | --- | --- | --- | --- | --- |
| [Nov 9](https://github.com/dota2modmanager/dota2-mod-manager/issues/3#issuecomment-6743863709) | Nov 9 | Nov 9 | Nov 5 | Nov 5 | 2 of 4 |
| [Nov 16](https://github.com/dota2modmanager/dota2-mod-manager/issues/3#issuecomment-6920063378) | Nov 16 | Nov 16 | Nov 9 | Nov 5 | 3 of 4 |
| [Nov 23](https://github.com/dota2modmanager/dota2-mod-manager/issues/3#issuecomment-7108831763) | Nov 23 | Nov 23 | Nov 21 | Nov 19 | 4 of 4 |

**Try the November 16 report.** Open the [free checker](https://crawlmark.firebaseapp.com/check.html), select UTC for both time zones and enter the November 7 release time above. Choose **Paste rows**, copy these four lines and select **Check crawl times**.

```text
2026-11-16	Yes
2026-11-16	Yes
2026-11-09	Yes
2026-11-05	Yes
```

Row 4 is the one to revisit. By November 23, the docs page had a November 19 visit on record. That settles the timing question. It can’t tell us which version Google saw or when the first visit happened.

**Did Google visit all four pages in the first 14 days?** Start with the November 23 report alone.

I can confirm only the docs page from that row. The cutoff was November 21 at 08:49:07 UTC. Both homepages show later dates. The facts page shows November 21 without a time.

Now look at November 16. Both homepages had a visit that day and the facts page had one on November 9. Together, the two reports confirm all four.

Save each dated check. A newer visit can replace the one you need to show a client.

I used public data for this Crawlmark example. The project’s [reporting script](https://github.com/dota2modmanager/dota2-mod-manager/blob/dec62395a3bd246e25c040e6c5c1113fb2a0e7f6/tools/seo-report.mjs) keeps only the date from Google’s [UTC timestamp](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult#IndexStatusInspectionResult). A visit on release day would need an exact time.

**Try one release of your own.** Set the time zones for your data, enter the actual release time and paste your saved dates and index results. [Did this change which pages you’d recheck?](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) Mention the four-page example and what you decided, even if nothing changed. Leave out URLs and client details.

### Check an export from Search Console

If Google lists several pages from one release under the same indexing issue, I’d start with one export. This works without setting up Google Cloud or connecting an account to Crawlmark.

1. In [Page indexing](https://support.google.com/webmasters/answer/7440203?hl=en), open one reason under **Why pages aren’t indexed**. Choose **Export → Download CSV**. Open **Table.csv** from the ZIP in a spreadsheet.
2. In the [hosted checker](https://crawlmark.firebaseapp.com/check.html), enter the production time and its zone. Choose **Paste rows**. Open **Match a release list to a Search Console export** and paste one changed URL per line. Keep capitalization and trailing slashes exact. Leave out URLs with query strings, login details or fragments.
3. In the second box, paste the **URL** and **Last crawled** columns together, including both English headings. Use year-month-day dates. Choose **Check crawl times**. If you already filtered the export to one release, you can leave the first box empty and check up to 200 rows.

Try this fictional release at **noon UTC on October 6, 2026**. Paste these three changed URLs in the first box.

```text
https://example.org/pricing
https://example.org/contact
https://example.org/guide
```

Paste this export in the second box.

```csv
URL,Last crawled
https://example.org/guide,2026-10-04
https://example.org/faq,2026-10-07
https://example.org/pricing,2026-10-08
https://example.org/help,1970-01-01
```

Look for **2 of 3** matches. Pricing had a later visit. Contact is missing from the export, so I’d inspect it separately. The guide had an older visit. The FAQ and Help stay out of this report.

Clear just the changed URLs and run the check again to see all four export rows. Check the FAQ in URL Inspection. October 7 in UTC+14 began two hours before the release. The export gives no time zone, so I check the full range from UTC+14 to UTC-12. The crawl zone selector has no effect on this export. The 1970 placeholder on Help counts as a missing date.

Google lists up to 1,000 examples and can omit pages even on smaller sites. Check absent pages separately. This comparison uses only the supplied rows and makes no assumption about current index status.

<details>
<summary>Two crawl dates changed. Which two pages did Google visit after launch?</summary>

I tried this fictional release in Crawlmark and [PageUtil](https://pageutil.com/gsc-indexing-report-comparison/). The pages went live at **noon UTC on August 28, 2026**. Both exports cover the same issue.

| Page | September 1 export | October 15 export |
| --- | --- | --- |
| A | August 20 | August 25 |
| B | August 20 | September 5 |
| C | August 30 | August 30 |

PageUtil flagged **A and B** as recrawled because their dates advanced. To check the release, paste the October rows into Crawlmark with the launch time above.

```tsv
URL	Last crawled
https://example.com/a	2026-08-25
https://example.com/b	2026-09-05
https://example.com/c	2026-08-30
```

**B and C** have visits after launch. C already had one in the first export. I'd recheck A first because its newer date still predates launch. A visit alone cannot confirm that Google indexed the edit.

</details>

### From Screaming Frog SEO Spider

Check whether the person who ran the scan enabled **URL Inspection** in the [Search Console integration](https://www.screamingfrog.co.uk/seo-spider/user-guide/tabs/). A scan time tells you when the auditor visited. If the export lacks Google’s **Last Crawl**, ask the property owner to [check three pages privately](https://crawlmark.firebaseapp.com/indexed-before-update.html#client-access).

<details>
<summary>Would a fresh site scan close the ticket?</summary>

On December 21, 2026, we added a quote link to three guides at 08:39:44.221 UTC. At 12:43 UTC all three pages returned HTTP 200 and the same `Last-Modified` time of 12:15:04 UTC. Had Google revisited any of them since we added the link?

Here are the saved **Last crawl** and index results from Search Console at 12:44 UTC, in order for the [launch guide](https://crawlmark.firebaseapp.com/indexed-before-update.html), [client example](https://crawlmark.firebaseapp.com/client-report.html) and [migration guide](https://crawlmark.firebaseapp.com/page-with-redirect.html).

```tsv
2026-12-21T02:05:05Z	Yes
2026-12-21T03:19:22Z	No
2026-12-21T04:26:11Z	No
```

Save the three rows as `guides.tsv` and run this from the project folder with Node 22 or later.

```sh
node skills/release-crawl-check/scripts/check.cjs 2026-12-21T08:39:44.221Z guides.tsv
```

**Zero of three** had a recorded visit since the change. Using the server’s modification time as the visit would give three of three. We could confirm the link was live. We kept the Google check open.

</details>

In a working copy of the inspection results, put **Last Crawl** first and **Summary** second for the same rows. Leave out addresses, headers, Coverage and Indexability. Use one successful inspection per page. Check for missing pages and retry API errors separately.

In [Paste rows](https://crawlmark.firebaseapp.com/check.html), choose the time zone used by the person who ran the export. If it differs from your device, convert to UTC or use offsets. Format dates as `YYYY-MM-DD HH:MM:SS` only when the source includes a time. Use a dash for an unavailable date.

For a fictional release on October 1, 2026 at noon UTC, try these tab-separated rows with both time zones set to UTC.

```text
2026-10-01 11:59:59	URL is on Google
2026-10-01 12:00:00	URL is on Google, but has issues
2026-10-01 12:00:01	URL is not on Google
-	Unknown
```

Two visits meet the cutoff. The indexed page with issues needs a review of its warning. The other recent visit needs an exclusion check. The first visit predates the change and the last page has no crawl date.

[What took the most time on your last release?](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) Mention SEO Spider and whether you had to get the dates, reformat the export or explain the results. Keep the export and page addresses private.

### One run from ROAST's Google Sheet

[ROAST’s inspection tool](https://weareroast.com/resources/tools/google-inspection-api-tool/) adds a row for each check. A page checked daily can appear seven times in a week. To count each changed page once, start with a single completed run after deployment.

1. On a new tab in the same workbook, copy the **Data** headers and up to 200 rows as values in **A:V**. Include only the URLs from one release and one Run ID. Compare the list with your deployment log to catch omitted pages. Leave the original Data tab intact.
2. Check the [column layout](https://github.com/Roast-Labs/Search-Console-URL-Inspection-API-Google-Sheet/blob/2fe8d70ba1813391654c4f28329b6a27f97c4ef5/src/00_Constants.gs#L162-L185). **A** is Run ID, **C** URL, **F** Indexing Verdict, **M** Last Crawl Time, **T** HTTP Status and **V** Error. **B** records when the inspection ran.
3. Paste the three tab-separated formulas below into **W2**. Fill **W:Y** down to the last result. They use English function names and comma separators.

```text
=IF(OR(A2="",C2=""),"Missing key",IF(A2<>$A$2,"Mixed runs",IF(SUMPRODUCT(--EXACT($C$2:$C$201,C2))>1,"Duplicate",IF(OR(T2<>200,V2<>""),"Retry",IF(AND(M2<>"",OR(COUNT(M2)=0,M2<=0)),"Check date","Ready")))))	=IF(W2<>"Ready",W2,IF(M2="","-",TEXT(M2,"yyyy-mm-dd hh:mm:ss")))	=IF(W2<>"Ready","Unknown",IF(F2="PASS","Yes",IF(OR(F2="FAIL",F2="NEUTRAL"),"No","Unknown")))
```

Every row in **W** should say **Ready**. Resolve mixed runs, missing keys, exact duplicate URLs and invalid dates first. **Retry** means the inspection needs review. A blank crawl time in a successful result stays unknown.

Copy **X:Y** without headers into [Paste rows](https://crawlmark.firebaseapp.com/check.html). Leave the URLs in Sheets. Choose UTC for a UTC sheet, or Local time if the spreadsheet and your device use the same time zone. If neither applies, get timestamps with explicit offsets first.

For example, if you shipped at 14:00:00, a crawl at 13:59:59 is too early even if the page is indexed. A crawl at 14:00:00 counts. If the date was lost during export, check the original cell before drawing a conclusion.

### From a bulk URL Inspection spreadsheet

Keep rows with missing dates so page numbers still line up. The checker accepts `No Data`, `never` or a single dash in the date column. Retry any API errors separately.

For the [sundios Excel export](https://github.com/sundios/Google-URL-Inspection-tool/blob/main/gsc_inspect.py#L283-L303), check the headers first. You need **C** `verdict`, **G** `lastCrawlTime`, **O** `_status_code` and **P** `_error`. Use the page verdict, never the mobile result.

1. In a working copy, keep the pages from one release together. Paste the two formulas below into empty cells starting at **Q2**. Fill both columns down to the last page.
2. If you see **Retry**, check that inspection first. An API request error leaves the page's crawl history unresolved. Retry failed requests before counting the batch.
3. Copy **Q and R only**, up to 200 results without headers, into [Paste rows](https://crawlmark.firebaseapp.com/check.html). Leave URLs and inspection links in the workbook.

```text
=IF(OR(O2<>200,P2<>""),"Retry",IF(OR(G2="",G2="No Data"),"-",G2))	=IF(Q2="Retry","Unknown",IF(C2="PASS","Yes",IF(OR(C2="FAIL",C2="NEUTRAL"),"No","Unknown")))
```

The formulas use English function names and comma separators. Under [Google's page verdicts](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult#Verdict), `PASS` maps to Yes, `FAIL` and `NEUTRAL` to No. All other verdicts stay unknown. A missing date stays missing even if the page has a verdict.

[Did this save time on a real release?](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) Tell us which step took longest. Please keep the workbook private.

### Did indexing improve, or did more inspections finish?

In this fictional example, a check stopped after 40 of 100 URLs. The next report showed twice as many indexed pages, up from 23 to 46. But the interrupted check left 60 unknown, so the earlier total could have been as high as 83.

| A · URLs in scope | B · Known index statuses | C · Indexed | D · Most that could be indexed |
| ---: | ---: | ---: | ---: |
| 100 | 100 | 60 | 60 |
| 100 | 40 | 23 | 83 |
| 110 | 105 | 46 | 51 |

Use one row per check, oldest first. Count each URL once. Include failed and skipped checks in A, leave them out of B and C. A missing crawl date can still have a known index status. Use the same definition of indexed throughout.

In D2, add every unresolved URL to the confirmed count. Fill down. This formula uses English function names and commas.

```text
=IFERROR(IF(AND(COUNT(A2:C2)=3,A2>0,A2=INT(A2),B2=INT(B2),C2=INT(C2),C2>=0,C2<=B2,B2<=A2),C2+A2-B2,"Check counts"),"Check counts")
```

Compare the ranges **C to D**. If the newer minimum is above the older maximum, the count rose. If the newer maximum is below the older minimum, it fell. Where ranges overlap, the totals alone cannot prove an increase or decrease.

**Client update**

We confirmed 46 indexed pages and have five left to check. Even if all five are indexed, that leaves at least nine fewer than the 60 we confirmed at the last complete check. The list changed, so we’ll compare the same URLs before naming any losses.

Would this change your next step, or would you need individual URLs first? [Tell us privately](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) without including client details.

## Copy this checklist into a release issue

- [ ] Record the production time, time zone and changed pages.
- [ ] Check the saved crawl date separately from index status.
- [ ] Investigate recent exclusions and fetch errors.
- [ ] Schedule the next inspection for older or missing crawl times.
- [ ] Send an aggregate update without private URLs.

### If the release moved URLs

In this [three-product migration example](https://crawlmark.firebaseapp.com/page-with-redirect.html), every redirect works. Two destinations are indexed and two have a crawl since the switch. Only one meets both conditions. Try the three rows before deciding what to tell the client.

- [ ] Verify that each old link reaches its intended destination. A “Page with redirect” result on the source can be expected.
- [ ] Check the saved inspection of the destination separately. Compare its last crawl with the time the redirect went live.
- [ ] Group destinations by switch time. Paste only dates and optional index statuses into the checker.
- [ ] Separate pages waiting for a newer visit from those already crawled and excluded. Review canonical choices before closing the task.

### Can I tell a client there were no 404s for 28 days?

Suppose all 14 pages in a move work today. None appears in the **Not found (404)** examples in Search Console. Can you close a ticket that requires 28 days without a Googlebot 404?

Consider two possible histories for one page. In both, Google got a 200 on day 27. On day 9 it got a 200 in one history and a 404 in the other. Both give the checker the same latest visit. Google’s [Page indexing examples](https://support.google.com/webmasters/answer/7440203?hl=en) can omit affected URLs, even below the 1,000-row limit.

I’d send this update if those were the only checks available.

> All 14 pages worked when we checked today. None appeared in Google’s 404 examples. We still need the request history to verify the full 28 days.

For the historical check, agree on the exact addresses, dates and time zone. Use complete server or CDN logs covering those requests and [verify Googlebot](https://developers.google.com/search/docs/crawling-indexing/verifying-googlebot). Count 404 responses and list pages with no recorded requests separately. If logs are missing for part of the window, say which dates you could verify. Keep raw logs private.

## Help shape the next version

Did you use the draft as written, change it, or stick with your usual process? [Tell us privately in Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor). A sentence about your last release is useful even if you got stuck. No sign-in is needed. Leave a work email only if you want a free pilot invitation and one follow-up.

Prefer [a public GitHub discussion](https://github.com/ariel-hi/release-crawl-check/issues/new?template=trial.yml)? If you try another deployment, reply to the same issue.

**GitHub feedback is public.** Leave out client names, page addresses, screenshots, exports, credentials and personal contact details. Only the separate release time request asks for a public docs path. Feedback is optional. No reports are submitted by the checker.
