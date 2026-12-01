# Wavora

A dark-themed e-commerce front end for headphones, earbuds, earphones and neckbands. Built with React and Chakra UI as a portfolio project.

> **Demo only.** Wavora is a fictional store. The brands (Wavora, Nimbus, Kairo), products, reviews and orders are made up, and no real payment is taken. Please don't enter real card details or a real password anywhere on the site.

## Features

- **Browse:** category pages, search with live suggestions, filters (brand, type, connectivity, price, rating) and sorting
- **Product page:** image gallery, quantity picker, pincode delivery check, features, specifications, reviews and related products
- **Cart:** quantity changes, coupons, price summary, free-delivery progress
- **Checkout:** validated address form and UPI / card / cash on delivery options, then an order confirmation
- **Accounts:** signup, login, forgot password, profile editing, password change, order history
- **Wishlist:** saved per account
- **Info pages:** About, Contact, FAQ, Shipping & Returns, Privacy Policy, Terms, and a 404 page
- **Responsive:** works from phone to desktop, dark theme only

## Tech stack

- React 18 and Vite
- Chakra UI (with a custom dark theme)
- React Router v6
- React Icons

## Getting started

```bash
npm install
npm run dev
```

Then open the local address Vite prints (usually http://localhost:5173).

To make a production build:

```bash
npm run build
npm run preview
```

## How it works

There is no backend. Everything is stored in the browser's `localStorage`:

- **Accounts:** stored as plain text. This is fine for a demo, but it is not real security.
- **Login protection:** checkout, orders, account and wishlist pages need a login. This is simulated on the front end only.
- **Cart:** guests can add items. The guest cart merges into the account cart on login.
- **Wishlist:** needs a login. A guest who clicks the heart is sent to login and the item is saved afterwards.
- **Orders:** kept per user, and the status (placed, shipped, delivered) is worked out from how old the order is.

### Try these coupon codes

| Code | Offer |
| --- | --- |
| `WAVE10` | 10% off, up to ₹500 |
| `NEW200` | ₹200 off orders above ₹1499 |
| `FREESHIP` | Free delivery |

## Project structure

```
src/
  Components/   shared UI: navbar, footer, product card, home sections, filters
  Context/      auth state and shop state (cart, wishlist, orders)
  Pages/        one file per route
  controllers/  login, signup and subscribe logic
  data/         products, footer links and page content
  utils/        small helpers (price format, storage, toasts)
  theme.js      Chakra dark theme
  constants.js  storage keys, delivery rules, coupons
```

## Deploying

This is a single-page app, so the host needs a rewrite rule that sends every route to `index.html`. Without it, refreshing a page like `/cart` shows a 404.

- **Vercel:** add a `vercel.json` with a rewrite of `/(.*)` to `/index.html`
- **Netlify:** add a `public/_redirects` file containing `/*  /index.html  200`

## Credits

Product photos are from [Unsplash](https://unsplash.com), used under the Unsplash license.
