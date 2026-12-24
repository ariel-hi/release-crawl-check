# Get Last crawl for a list of URLs

If you’re opening URL Inspection one page at a time, I wrote this Google Sheets script for Crawlmark. Paste a URL list into a private sheet. Run `getDates` to get two columns you can paste into the [release checker](https://crawlmark.firebaseapp.com/check.html).

**Can I skip setup?** If the pages share an indexing issue, I’d try [one Search Console export](../README.md#check-an-export-from-search-console) first. It gives dates for a sample of pages. Use the script below if pages are missing, you need exact times or you want to rerun the same list.

**Only checking two pages?** In [Crawlmark](https://crawlmark.firebaseapp.com/check.html), enter the time both changes went live and select its time zone. Choose **Paste rows**. For each page, paste the saved **Last crawl** from URL Inspection on its own line. Select **Local time** if the dates use your device’s time zone. Otherwise convert them to UTC and select **UTC**. Use a dash if a date is missing. Choose **Check crawl times**. You can do this without sharing URLs or setting up Google Cloud.

**Before you connect Sheets** · Use a Google account with access to the Search Console property and a separate standard Cloud project for this script. [Google warns](https://developers.google.com/apps-script/guides/cloud-platform-projects) that linking a script can require people using other apps in the same project to authorize again. Avoid projects that handle production sign-in or other integrations. You can’t switch the script back to its default project.

**Start with two pages.** Compare the results with the saved inspections in Search Console. I haven’t verified Apps Script authorization or a live inspection from Sheets.

I replayed 143 saved inspections from one site through both exports using a simulated Sheets environment. For a December 5 release, the checker found 25 pages with a recorded visit since release, 95 with an older visit and 23 without a date. The dashboard CSV preserved all 143 addresses, dates and index results. If an inspection includes an error alongside a verdict, the script stops without creating a results tab.

The script checks the first URL by itself. If that works, it sends groups of up to ten. On a longer list, an error on the second URL can mean eleven requests have already gone out. A failed group stops the run without a results tab. Retrying starts from the first URL.

## Which rows belong to my release?

I checked a Search Console issue list with 715 examples against a release of 143 pages. Only 86 matched. I could compare those dates immediately. The other 57 pages needed a separate check.

For a quick comparison, open [Crawlmark](https://crawlmark.firebaseapp.com/check.html), choose **Paste rows** and expand **Match a release list to a Search Console export**. Paste the changed URLs first and the export with both headings second. [Try three pages](../README.md#check-an-export-from-search-console) to see how a missing match appears. Both lists stay in your browser.

### Keep the comparison in Sheets

Use two tabs in a private spreadsheet. Keep one exact URL per row, including the same capitalization and trailing slash. Remove duplicates first. These Google Sheets formulas cover up to 200 release pages and 1,000 exported examples. Make sure the Examples tab has at least 1,001 rows including the headings.

1. In **Release**, put the pages you changed in A2 down. In **Examples**, paste the [two export columns](../README.md#check-an-export-from-search-console) in A and B with their headings in row 1.
2. In **Release** B2, fill this formula down your list. Save the rows marked **Check separately**. An absent URL tells you nothing about its index status.

```text
=IF(A2="","",IF(SUM(ARRAYFORMULA(--EXACT(Examples!$A$2:$A$1001,A2)))>0,"In export","Check separately"))
```

3. In **Examples** C2, fill this formula down the export.

```text
=IF(A2="","",IF(SUM(ARRAYFORMULA(--EXACT(Release!$A$2:$A$201,A2)))>0,"Keep",""))
```

4. Filter column C to **Keep**. Copy the visible cells in A and B, including **URL** and **Last crawled**. Use dates like `2026-10-06`. In [Crawlmark](https://crawlmark.firebaseapp.com/check.html), enter the release time and choose **Paste rows**. Check the page count against **In export**.

For the 86 matches, 15 dates fell after launch, 65 before and six were too close to call. I’d look up those six exact times before reporting a figure to a client.

I tested both formulas in Google Sheets with 143 fictional release URLs and 715 examples. Both tabs found the same 86 matches. A change in capitalization or an extra trailing slash kept a URL out of the results. These formulas only compare text in the two tabs. They don’t call Search Console or request indexing.

## Set up once

**Check the Cloud project first.** [Google lists the Search Console API as free](https://developers.google.com/webmaster-tools/pricing), subject to usage limits. The Cloud console may still ask you to choose a billing account when you create a project. If you don’t have a separate project you can use without linking billing, skip the script. [Match a Search Console export](https://crawlmark.firebaseapp.com/check.html#match-export) or paste the saved crawl times for two pages as described above.

1. Create a new, private Google spreadsheet. Rename the first tab **URLs**. In **A1** enter the exact property name. Use `sc-domain:example.org` for a Domain property or a prefix such as `https://www.example.org/` with the trailing slash. Replace the example with your own property.
2. Paste two page URLs as plain values in **A2** and **A3**, one per row. Leave the other columns empty. Use public page addresses with lowercase host names. Omit URLs with queries, fragments, credentials or custom ports. Keep distinct pages separate.
3. Open **Extensions → Apps Script**. Review [Code.gs](Code.gs) and replace the starter function with the full file. In **Project Settings**, [show the manifest in the editor](https://developers.google.com/apps-script/concepts/manifests). Return to **Editor**, replace the contents of `appsscript.json` with [this manifest](appsscript.json) and save.
4. In the [dedicated Cloud project](https://developers.google.com/apps-script/guides/cloud-platform-projects), enable the [Google Search Console API](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com). Configure the Google Auth Platform consent screen for your own use. If the audience is external and the app is in testing, add your Google account as a test user. The script uses your Google authorization. It needs no API key or service account file.
5. In Apps Script **Project Settings → Google Cloud Platform Project → Change project**, enter the Cloud project **number** and select **Set project**. Use a new script for this. Changing the project of an existing integration can disrupt it.
6. Choose one export below. In **Editor**, select its function and click **Run**. Review Google’s permission prompt. The manifest requests access to this spreadsheet, external requests and read-only Search Console data. Only authorize your own reviewed copy. If your organization blocks access, stop and check with your administrator.

**Where did you stop?** [Tell me privately](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) if setup got in the way or the script saved you work. Only your role and how far you got are required. In the third field you can mention Sheets and the step you reached. Leave out URLs, account details and exports.

## Check crawl dates

Run **getDates** with only column A filled in. If you need index results too, go straight to [the dashboard export](#compare-index-results) to avoid inspecting the same pages twice.

After a successful run, open the new **Crawls** tab with the UTC run timestamp. Select columns A and B through the last populated row, including the header. For example, a two-page result might look like this.

```text
URL	Last crawl
https://example.org/guide	2026-10-07T09:15:00Z
https://example.org/faq	-
```

Enter the production time for those pages in [Crawlmark](https://crawlmark.firebaseapp.com/check.html). Choose **Paste rows**, paste the two columns and choose **Check crawl times**. The timestamps ending in Z are UTC. The dash means Google supplied no crawl time. The exported columns say nothing about whether a page is indexed.

## Compare index results

This option keeps the crawl dates and index results together. Use it when a client wants to know which launch pages gained or lost indexed status.

1. On **URLs**, use A1 and A2 onward as above. Use one protocol and host per report. Set **B1** to **Plain text** and enter the actual time the change went live in UTC, including seconds. For example, `2026-10-06T12:00:00Z`. Leave the rest of column B empty.
2. Run **getReport**. Keep the new **Report** tab. For a second check of the same release, leave B1 unchanged and run **getReport** again. Each run creates a separate tab.
3. In the **latest** Report tab, copy A1 through column G of the last page row, including headings and blank cells. For two pages, copy **A1:G3**. In the [Crawlmark dashboard](https://crawlmark.firebaseapp.com/), choose **Import report**, paste the cells and select **Open report**.
4. If you have an **earlier** Report tab, copy its rows the same way. Choose **Compare snapshots**, paste the earlier rows and select **Compare pasted report**. A second import would replace the latest report.
5. Close the comparison and choose **Client brief**. If the two lists differ, check which pages matched before describing gains or losses. [See the weekly example](https://crawlmark.firebaseapp.com/client-report.html#weekly).

**Prefer files?** On each Report tab choose **File → Download → Comma Separated Values (.csv)**. Select the latest file in **Import report** and the earlier file in **Compare snapshots**. Keep the files private. They contain page addresses.

**Just checking crawl times?** Copy columns E through G including the headings into **Paste rows** in the [checker](https://crawlmark.firebaseapp.com/check.html). Enter the same release time there.

The script uses the time the batch finished for `checkedAt`. A blank crawl date stays unknown. For [Google’s page verdicts](https://developers.google.com/webmaster-tools/v1/urlInspection.index/UrlInspectionResult#Verdict), PASS becomes Yes, FAIL and NEUTRAL become No, and other verdicts stay blank. The CSV leaves out technical diagnosis. Check Search Console for exclusion reasons, fetch errors and canonical choices before recommending a fix.

**What I tested** · I ran both exports with simulated Google responses and replayed 73 saved checks with 41 comparisons. I also exported a 200-page fictional report from Google Sheets. Crawlmark imported all 200 rows, including a URL with a comma and a final row with no crawl date or verdict.

For a new release, clear the old inputs on **URLs** first. Use up to 200 addresses per run. Each run creates a new tab. Google stores your sheet and its history. Use a private spreadsheet and delete results you no longer need.

## What leaves the sheet

The script sends the property and each address to [Google’s URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) under your account. It reads saved results. It never visits the page, requests indexing, contacts Crawlmark or saves your access token. The checker runs separately in your browser without signing in.

Each URL uses one inspection from [Google’s shared quota for the site](https://developers.google.com/webmaster-tools/limits). If a request fails, the script stops before creating a results tab. Earlier requests can still count. For 401 or 403, check the account, property, Cloud project and API access. For 429, wait for quota to become available. If a run times out, try fewer rows.

Ariel
