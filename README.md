# Check CSV for duplicate & conflicting emails before HubSpot import

Client-side CSV preflight before HubSpot / Mailchimp / Klaviyo import — catch duplicate and conflicting emails before they become duplicate contacts.

**Try in browser (zero upload):** https://email.newkwlab.com/csv-import-preflight/

| Check | This CLI / browser preflight | Full EmailCheck |
|---|---|---|
| Duplicate & conflicting rows | Yes, locally | Yes |
| Typo / disposable / catch-all signals | No | Yes |
| Data leaves your machine | No | API call |

Zero-dependency CLI. Run it in 10 seconds:

    npx github:binbin7418-dotcom/csv-import-preflight --sample
    npx github:binbin7418-dotcom/csv-import-preflight your-list.csv

It reports row count, unique emails, duplicates and conflicting rows for the same email. For typo, disposable-domain and catch-all checks, use the free web version: https://email.newkwlab.com/csv-import-preflight/

Also mirror datasets: Tool Tasting 12-SKU test table https://dir.newkwlab.com/tests/product-image-resizers/ and EmailCheck 34-sample benchmark https://email.newkwlab.com/ (952ms vs 2,636ms median). License CC-BY-4.0 for datasets.

## Newsletter
Tool Tasting: one job, same files, real outputs — https://buttondown.com/tool-tasting


