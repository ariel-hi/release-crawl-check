# Get Last crawl for a list of URLs

If you’re opening URL Inspection one page at a time, I wrote this Google Sheets script for Crawlmark. Paste a URL list into a private sheet. Run `getDates` to get two columns you can paste into the [release checker](https://crawlmark.firebaseapp.com/check.html).

**What you need** · A Google account with access to the Search Console property and permission to configure an Apps Script project. The one-time setup uses Google Cloud. If you already have the dates, skip setup and paste them straight into the checker.

**Test status** · I tested the script with simulated Google responses and checked its output in Crawlmark. A live run in Google Sheets still needs verification. Start with two pages and compare the results with the saved inspections.

## Set up once

1. Create a new, private Google spreadsheet. Rename the first tab **URLs**. In **A1** enter the exact property name. Use `sc-domain:example.org` for a Domain property or a prefix such as `https://www.example.org/` with the trailing slash. Replace the example with your own property.
2. Paste two page URLs as plain values in **A2** and **A3**, one per row. Leave the other columns empty. Use public page addresses with lowercase host names. Omit URLs with queries, fragments, credentials or custom ports. Keep distinct pages separate.
3. Open **Extensions → Apps Script**. Review [Code.gs](Code.gs) and replace the starter function with the full file. In **Project Settings**, [show the manifest in the editor](https://developers.google.com/apps-script/concepts/manifests). Return to **Editor**, replace the contents of `appsscript.json` with [this manifest](appsscript.json) and save.
4. Use a [standard Google Cloud project](https://developers.google.com/apps-script/guides/cloud-platform-projects) you control. Enable the [Google Search Console API](https://console.cloud.google.com/apis/library/searchconsole.googleapis.com) in that project. Configure the Google Auth Platform consent screen for your own use. If the audience is external and the app is in testing, add your Google account as a test user. No billing setup, API key or service account file is needed for this script.
5. In Apps Script **Project Settings → Google Cloud Platform Project → Change project**, enter the Cloud project **number** and select **Set project**. Use a new script for this. Changing the project of an existing integration can disrupt it.
6. In **Editor**, select **getDates** and click **Run**. Review Google’s permission prompt. The manifest requests access to this spreadsheet, external requests and read-only Search Console data. Only authorize your own reviewed copy. If your organization blocks access, stop and check with your administrator.

## Check a release

After a successful run, open the new **Crawls** tab with the UTC run timestamp. Select columns A and B through the last populated row, including the header. For example, a two-page result might look like this.

```text
URL	Last crawl
https://example.org/guide	2026-10-07T09:15:00Z
https://example.org/faq	-
```

Enter the production time for those pages in [Crawlmark](https://crawlmark.firebaseapp.com/check.html). Choose **Paste rows**, paste the two columns and choose **Check crawl times**. The timestamps ending in Z are UTC. The dash means Google supplied no crawl time. The exported columns say nothing about whether a page is indexed.

For another check, clear the old addresses below A1 on **URLs**, paste up to 200 addresses from one release, then run **getDates** again. A new tab preserves the previous result. Google stores your sheet and its history. Use a private spreadsheet and delete results you no longer need.

## What leaves the sheet

The script sends the property and each address to [Google’s URL Inspection API](https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect) under your account. It reads saved results. It never visits the page, requests indexing, contacts Crawlmark or saves your access token. The checker runs separately in your browser without signing in.

Each URL uses one inspection from [Google’s shared quota for the site](https://developers.google.com/webmaster-tools/limits). If a request fails, the script stops before creating a results tab. Earlier requests can still count. For 401 or 403, check the account, property, Cloud project and API access. For 429, wait for quota to become available. If a run times out, try fewer rows.

**Did it save you work?** [Tell me privately](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) how many pages you checked and where you got stuck. Leave out URLs, account details and exports.

Ariel
