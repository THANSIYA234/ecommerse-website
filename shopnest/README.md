# ShopNest

ShopNest is a modern e-commerce storefront built with React and Vite. It includes a product catalog, category browsing, product detail pages, cart functionality, customer accounts, and responsive storefront styling. All catalogue, order and contact data comes from the ShopNest API.

## Features

- Responsive home page with hero section and category highlights
- Product listing with filtering and sorting
- Product detail page with quantity controls and related products
- Shopping cart with subtotal, tax, and checkout summary
- Registration, sign in and order history
- Contact page and newsletter section

## Tech Stack

- React
- Vite
- React Router
- Axios
- Lucide React icons
- CSS modules / custom CSS styling

## Getting Started

### Install dependencies

npm install

### Run the app locally

npm run dev

The Vite dev server proxies `/api` to `http://localhost:5000`, so start the
backend on that port and no extra configuration is needed.

### Build for production

npm run build

Set `VITE_API_URL` to the deployed API (including the `/api` prefix) before
building — see `.env.example`.

## Project Structure

- src/App.jsx — route setup
- src/pages — page-level views
- src/components — reusable UI sections
- src/api — HTTP client and endpoint wrappers
- src/context — cart and auth state
- src/data/categories.js — category list used by the filters
- src/hooks — custom React hooks
- src/utils/format.js — currency and formatting helpers

## API

The frontend talks to the ShopNest API at `/api`:

| Area | Endpoints |
| --- | --- |
| Catalogue | `GET /api/products`, `GET /api/products/:id` |
| Accounts | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/getme` |
| Orders | `POST /api/orders`, `GET /api/orders/my` |
| Contact | `POST /api/contact` |

The JWT returned by the auth endpoints is stored in `localStorage` and sent as
an `Authorization: Bearer <token>` header on authenticated requests.
