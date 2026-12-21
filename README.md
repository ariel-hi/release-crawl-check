# Release Crawl Check

**Did Google revisit the pages you shipped?** A page can be indexed even when its last recorded crawl predates your update. If a client asks whether Google has seen a fix, separate those two answers.

[Run the free check](https://crawlmark.firebaseapp.com/check.html) · [Open a five-page sample](https://crawlmark.firebaseapp.com/) · [Share private feedback](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor)

Release Crawl Check is a browser tool from Crawlmark. No account or Google connection is needed to do the comparison. Use a production timestamp and saved Last crawl times from your own Search Console property. The checker does its calculations in your browser. It doesn't request indexing.

### One Google crawl, two releases

In our own rollout, Search Console showed the checker as indexed. Google had fetched the page about 14 minutes after launch and 20 minutes before a later report update. We matched the saved response to the earlier HTML using Firebase Hosting records. [Switch between the two releases](https://crawlmark.firebaseapp.com/indexed-before-update.html) to see what a client could reasonably conclude from each.

If you send release updates, try the [free two-release pilot](https://crawlmark.firebaseapp.com/indexed-before-update.html#pilot). Compare the time you spend writing a client update twice, on different deployments. Keep the worksheet and any project details on your own device.

## Try this on your next release

1. Choose a few important pages that changed together. Record when the deployment finished in production, including the time zone.
2. In [Google URL Inspection](https://support.google.com/webmasters/answer/9012289?hl=en), open the saved result for each URL. Find **Last crawl** in **Page indexing**. The live test answers a different question.
3. In the checker, choose the time zones and enter the dates. Mark missing dates as unknown. Add index status if available.
4. Copy the summary to your release ticket. Recheck after a few days if the latest recorded crawls still predate the release.

### Worked example

A documentation release finished on September 2 at 14:00 UTC. All dates below are fictional and use UTC.

| Page | Last crawl | In the index? | What to tell the team |
| --- | --- | --- | --- |
| Install | Sep 2, 11:30 | Yes | The latest recorded crawl was before the release. |
| Guides | Sep 3, 09:00 | No | Google crawled after release. Check why the page was excluded. |
| Reference | No date | Unknown | There is no recorded time to compare. |

A timestamp alone cannot establish which version Google saw, whether it indexed the change, or whether rankings improved.

## Copy this checklist into a release issue

- [ ] Record the production time, time zone and changed pages.
- [ ] Check the saved crawl date separately from index status.
- [ ] Investigate recent exclusions and fetch errors.
- [ ] Schedule the next inspection for older or missing crawl times.
- [ ] Send an aggregate update without private URLs.

## Help shape the next version

We want to learn from developers, SEO consultants and agencies that ship frequently. [Tell us privately in Google Forms](https://docs.google.com/forms/d/e/1FAIpQLSesALJWgmv0D62kxUBDMdFNk4cmNDiH0djPOS2seI3pKjRqfw/viewform?usp=publish-editor) what happened after a release, even if you gave up. No sign-in is needed. Optionally leave a work email if you want a pilot invitation and one follow-up. Would a recurring, client-ready report for up to five sites be worth US$29 per month? There is no checkout or paid commitment.

Prefer [a public GitHub discussion](https://github.com/ariel-hi/release-crawl-check/issues/new?template=trial.yml)? If you try another deployment, reply to the same issue.

**GitHub issues are public.** Never share client names, page addresses, screenshots, exports, credentials or personal contact details. Feedback is optional. No reports are submitted by the checker.
