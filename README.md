# Njie Fashion storefront

A mobile-first fashion storefront for Njie Fashion, built with HTML, CSS, vanilla JavaScript, and a lightweight Node.js backend.

## Run locally

Run `npm install`, then `npm start` and open `http://localhost:8000`. Use Node.js 18 or newer. Do not open `index.html` through a static file server for real sign-in, checkout, inventory, or admin permissions; GitHub Pages uses a local-only demo instead.

On the first run, open the dedicated **Admin** tab and create the first admin account using an email not used by a customer account and a unique password of at least 14 characters. Alternatively, provision it with `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables, using a distinct email. Customers register and sign in through the **Akun** tab with a separate email and password of at least 10 characters. Admin and customer sign-in routes check the account role; passwords are stored as salted scrypt hashes and sessions use HttpOnly, SameSite cookies.

## Deploy to Vercel

Connect this repository to Vercel and add `DATABASE_URL` as an environment variable using a pooled PostgreSQL connection string from a hosted provider such as Neon. Vercel deploys the `/api` serverless function automatically; the function creates its state table and seeds the catalog on first use. The database is required for login, sessions, orders, and admin updates. Do not commit the connection string.

Optionally set both `ADMIN_EMAIL` and `ADMIN_PASSWORD` in Vercel to provision an admin account (use a distinct email and a password of at least 14 characters). Otherwise, create the first admin in the **Admin** tab after deployment. Local `.njie-data/store.json` is not deployed, so existing local accounts and orders are not copied to the hosted database.

## Deploy to GitHub Pages (demo only)

In the repository, open **Settings → Pages**, choose the `main` branch and `/ (root)` as the publishing source, then save. GitHub Pages serves the storefront as static files; on `github.io` the app switches to browser-local demo storage. To preview that mode elsewhere, add `?demo=1` to the URL.

The demo supports customer/admin screens, inventory, and orders in the same browser, but its data is not shared with other visitors or devices. Browser storage can be edited by its user, so demo accounts are not secure and must not be used for real customers, passwords, payments, or orders. For real accounts and shared data, use the Vercel + PostgreSQL deployment above.

## Included flows

- Home, category browsing, predictive search, product filters and sorting
- Product details, size guide, fit recommendation, wishlist, and quick add
- Cart, discount code, shipping, payment, checkout, and order tracking
- Empty states, stock notifications, and confirmation messages
- Dedicated, server-protected Admin tab for order monitoring and status updates, plus product/price/stock management
- Checkout orders and inventory are persisted by the backend; orders reduce stock by purchased size and prevent overselling
- Separate customer and admin accounts/sign-in, email-based account switching, and customer-scoped order history
- 23 catalog products, including shoes, watches, and trousers with their own size options

For local development, the backend stores its data in `.njie-data/store.json`, which is excluded from Git. On Vercel, app state is stored in the PostgreSQL database configured by `DATABASE_URL`. The first-admin setup is intended for a local/private installation; bind the server to localhost until an admin is configured. For public deployment, set `NODE_ENV=production`, provision admin credentials through the host's secret manager, use HTTPS, and add an email verification/password recovery provider. Email addresses are not verified by this starter implementation.