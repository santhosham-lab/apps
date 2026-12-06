# PriceScout

A free, browser-based product price comparison helper for Indian shoppers.

## Hosting
Published through GitHub Pages from the repository's existing Pages workflow.

## How it works
1. Paste a product URL and confirm/edit the product name.
2. Open retailer-specific searches for the same product.
3. Confirm the exact model/variant on the retailer site.
4. Enter the displayed product price and delivery fee.
5. PriceScout calculates the lowest recorded final price and saves comparisons in this browser.

## Data and privacy
- No account, server, database, or API key is required.
- Saved comparisons use browser LocalStorage on the current device/browser.
- Clearing browser site data may remove saved comparisons.
- No product data is sent to a PriceScout backend.

## Important limitation
This static browser-only app does not scrape retailer pages or claim automatic live price retrieval. Retailer sites commonly block cross-origin requests and may restrict automated access. Search links are provided so shoppers can verify current prices directly. Prices, coupons, delivery fees, stock, seller and return terms must be checked at checkout.

## Deploy
The repository workflow copies `price-scout/` into the published GitHub Pages artifact at `/price-scout/`.
