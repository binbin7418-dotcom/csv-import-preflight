# Check CSV for duplicate & conflicting emails before HubSpot import

Zero-dependency CLI. Run it in 10 seconds:

    npx csv-import-preflight --sample
    npx csv-import-preflight your-list.csv

It reports row count, unique emails, duplicates and conflicting rows for the same email. For typo, disposable-domain and catch-all checks, use the free web version: https://email.newkwlab.com/csv-import-preflight/

Also mirror datasets: Tool Tasting 12-SKU test table https://dir.newkwlab.com/tests/product-image-resizers/ and EmailCheck 34-sample benchmark https://email.newkwlab.com/ (952ms vs 2,636ms median). License CC-BY-4.0 for datasets.
