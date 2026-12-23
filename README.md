# Scale Society — Website Starter

A responsive, premium dark-theme frontend starter for **Scale Society** — “Curated for the Collectors.”

## Included files
- `index.html` — homepage, collection, story section and cart drawer
- `style.css` — responsive black, red and graphite styling
- `products.js` — sample catalogue and owner-editable demo prices
- `app.js` — category filters, browser cart and checkout preview

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Change products and prices
Edit the `PRODUCTS` array in `products.js`. Each product has an `id`, `name`, `category`, `price` (in INR) and `emoji` placeholder.

## Upload to GitHub Pages
1. Extract this ZIP.
2. Open your `scale-society` GitHub repository.
3. Upload the five files from this folder to the repository root.
4. In **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

## Important limitation
This is a frontend demonstration only. The cart is stored in the browser session and checkout is a preview alert. It does **not** process real payments, store orders securely, authenticate an admin, or provide a production product-management dashboard. Add a secure backend and payment gateway before taking customer orders.
