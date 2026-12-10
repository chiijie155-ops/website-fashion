# Njie Fashion storefront

A mobile-first fashion storefront for Njie Fashion, built with HTML, CSS, vanilla JavaScript, and a dependency-free Node.js backend.

## Run locally

Run `node server.js`, then open `http://localhost:8000`. Use Node.js 18 or newer. Do not open `index.html` through a static file server: sign-in, checkout, inventory, and admin permissions require the API.

On the first run, open the dedicated **Admin** tab and create the first admin account using an email not used by a customer account and a unique password of at least 14 characters. Alternatively, provision it with `ADMIN_EMAIL` and `ADMIN_PASSWORD` environment variables, using a distinct email. Customers register and sign in through the **Akun** tab with a separate email and password of at least 10 characters. Admin and customer sign-in routes check the account role; passwords are stored as salted scrypt hashes and sessions use HttpOnly, SameSite cookies.

## Included flows

- Home, category browsing, predictive search, product filters and sorting
- Product details, size guide, fit recommendation, wishlist, and quick add
- Cart, discount code, shipping, payment, checkout, and order tracking
- Empty states, stock notifications, and confirmation messages
- Dedicated, server-protected Admin tab for order monitoring and status updates, plus product/price/stock management
- Checkout orders and inventory are persisted by the backend; orders reduce stock by purchased size and prevent overselling
- Separate customer and admin accounts/sign-in, email-based account switching, and customer-scoped order history
- 23 catalog products, including shoes, watches, and trousers with their own size options

The backend stores its data in `.njie-data/store.json`, which is excluded from Git. The first-admin setup is intended for a local/private installation; bind the server to localhost until an admin is configured. For public deployment, set `NODE_ENV=production`, provision admin credentials through the host's secret manager, use HTTPS, and add an email verification/password recovery provider. Email addresses are not verified by this starter implementation.