# Ghorbanzadeh Shop

A small single-page e-commerce storefront built with React and Vite. Product data is loaded from the public [Fake Store API](https://fakestoreapi.com), and the app supports browsing products, searching by title, filtering by category, viewing product details, and managing a shopping cart through checkout.

## Overview

This project is a client-side React application. There is no backend in this repository: all product data comes from `https://fakestoreapi.com/products`, and cart state lives entirely in the browser via Redux Toolkit. Search and category filters are kept in the URL query string, so a filtered product view can be bookmarked or shared.

## Features

- **Product listing** loaded from the Fake Store API, displayed as cards with image, shortened title, and price.
- **Live product search** by title, applied automatically while typing; matching is case-insensitive and ignores surrounding whitespace. When the search field is empty or contains only whitespace, the search filter is cleared and all products are shown again.
- **Category filtering** through a sidebar with the fixed categories: All, Electronics, Jewelery, Men's Clothing, and Women's Clothing.
- **URL-synced filters** using the `search` and `categoris` query parameters (for example `/products?search=gold&categoris=jewelery`).
- **Product details page** with image, full title, description, category, price, and a link back to the shop.
- **Shopping cart** supporting add, increase quantity, decrease quantity, and remove, with a live item counter in the header.
- **Checkout page** showing the cart total, total quantity, checkout status, and a `CHECKOUT` action that clears the cart.
- **Loading state** while products are being fetched.
- **404 page** for unmatched routes.
- **Flexible product grid** that wraps cards to fill the available width, with separate CSS-module layouts for the product list, detail view, and basket.

## Technology Stack

| Area | Technology |
| --- | --- |
| UI library | React 19 |
| Build tool | Vite 7 |
| Routing | React Router DOM 6 |
| State management | Redux Toolkit 2 with React Redux 9 |
| HTTP client | Axios 1 |
| Icons | react-icons 5 |
| Loading spinner | react-spinners 0.17 |
| Linting | ESLint 9 with `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` |

## Project Structure

```text
.
├── index.html                  # Vite HTML entry point
├── package.json                # Scripts and dependencies
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint flat configuration
├── public/
│   └── vite.svg
└── src/
    ├── main.jsx                # Application entry: router and Redux Provider
    ├── App.jsx                 # Route definitions
    ├── index.css               # Global styles
    ├── app/
    │   └── store.js            # Redux store configuration
    ├── components/
    │   ├── BasketCart.jsx      # Cart row with quantity controls
    │   ├── BasketSideBar.jsx   # Cart summary and checkout action
    │   ├── Card.jsx            # Product card with cart controls
    │   ├── Loader.jsx          # Loading spinner
    │   ├── SearchBox.jsx       # Search input and search button
    │   ├── SideBar.jsx         # Category filter sidebar
    │   └── *.module.css        # Component-scoped styles
    ├── constant/
    │   └── list.js             # Static category list
    ├── context/
    │   ├── CartContext.jsx     # Legacy context implementation (not mounted)
    │   └── ProductContext.jsx  # Legacy context implementation (not mounted)
    ├── features/
    │   ├── cart/
    │   │   └── caerSlice.js    # Cart slice and actions
    │   └── product/
    │       └── productSlice.js # Product fetch thunk and slice
    ├── helper/
    │   └── helper.js           # Search, filter, query, and cart calculations
    ├── layout/
    │   └── Layout.jsx          # Header, cart link, and footer
    ├── pages/
    │   ├── ProductsPage.jsx    # Product list with search and categories
    │   ├── DetailsPage.jsx     # Single product details
    │   ├── CheckOutPage.jsx    # Cart / checkout page
    │   ├── 404.jsx             # Not-found page
    │   └── *.module.css        # Page-scoped styles
    └── services/
        └── config.js           # Axios instance for the Fake Store API
```

The `src/context` files are alternative cart/product implementations kept in the repository but not used by the running app; the application uses the Redux slices in `src/features`.

## Prerequisites

- Node.js `^20.19.0` or `>=22.12.0` (the version range required by Vite 7)
- npm (bundled with Node.js)
- An internet connection, since product data is fetched from the public Fake Store API

## Installation

```bash
git clone <repository-url>
cd store-project
npm install
```

Replace `<repository-url>` with this repository's Git URL.

## Environment Variables

No environment variables are required. The API base URL is defined directly in `src/services/config.js`:

```js
const api = axios.create({ baseURL: "https://fakestoreapi.com" });
```

If you need to point the app at a different Fake Store API-compatible endpoint, change this value in that file. No API key or authentication is used.

## Available Scripts

Defined in `package.json`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint over the project |

There is currently no automated test suite or `test` script configured in this repository.

## Running Locally

```bash
npm run dev
```

Vite prints the local URL (by default `http://localhost:5173`). Open it in a browser; the root route redirects to `/products`.

## Building for Production

```bash
npm run build
npm run preview
```

The production output is written to `dist/`. Because the app uses client-side routing with `BrowserRouter`, a static host must be configured to serve `index.html` for unknown paths so that routes such as `/products/1` and `/checkout` work on direct navigation or refresh.

## Application Workflow

### Routing

Routes are defined in `src/App.jsx`:

| Path | Page | Behavior |
| --- | --- | --- |
| `/` | Redirect | Redirects to `/products` |
| `/products` | `ProductsPage` | Product list with search and category filters |
| `/products/:id` | `DetailsPage` | Details for one product |
| `/checkout` | `CheckOutPage` | Cart contents and checkout summary |
| `*` | `404.jsx` | Displays `404` |

### Browsing, search, and filtering

1. `ProductsPage` dispatches `fetchProducts()` when it mounts.
2. On load, filters are read from the URL (`search` and `categoris`) by `getInitioalQuery`.
3. Typing in the search box updates the `search` state and the query immediately. The input value is lowercased and trimmed, and `searchProducts` matches products whose title contains that text. No button click is needed; the search button remains available and applies the same query.
4. Clearing the input, or entering only whitespace, removes the `search` parameter, so `searchProducts` returns the full product list. Any active category filter is still applied.
5. Selecting a category updates the `categoris` parameter; only products whose `category` exactly equals the selected value are shown. Selecting `All` removes the category parameter.
6. A query effect writes the current filters to the URL with `setSearchParams`, and the displayed list is computed with `searchProducts` followed by `filterProducts`.

### Product details

Clicking the details icon on a card navigates to `/products/:id`. `DetailsPage` looks the product up from the Redux product state (dispatching `fetchProducts()` on mount as well) and renders the image, title, description, category, and price. If the product is not available yet, it shows the loader.

### Cart and checkout

- Product cards include controls to add an item, increase or decrease its quantity, and remove it. Quantity comes from the Redux cart state through `productQuantity`.
- The cart slice keeps `selectedItems`, `itemsCounter`, `total`, and `checkout`. Totals are recalculated with `sumprice` and `sumQuantity` after each change.
- The header shows the current item count when it is greater than zero and links to `/checkout`.
- `CheckOutPage` lists the selected items with their own quantity controls and shows a sidebar with total price, total quantity, and status. If the cart is empty, it displays `Empty`.
- The `CHECKOUT` button resets the cart (`selectedItems`, totals, and counter) and marks `checkout` as `true`.

## API Integration

The app uses a single Axios instance in `src/services/config.js` with the base URL `https://fakestoreapi.com`. A response interceptor returns `response.data` directly, so callers receive the parsed payload rather than the full Axios response.

Only one endpoint is used:

| Method | Endpoint | Used by | Purpose |
| --- | --- | --- | --- |
| GET | `/products` | `fetchProducts` thunk in `src/features/product/productSlice.js` | Fetch the full product list |

The Fake Store API is public and read-only; no authentication headers or tokens are configured. Product details are not fetched separately: `DetailsPage` reuses the products already loaded into the Redux store.

Each product is expected to follow the Fake Store API shape:

```json
{
  "id": 1,
  "title": "Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops",
  "price": 109.95,
  "description": "...",
  "category": "men's clothing",
  "image": "https://fakestoreapi.com/img/...",
  "rating": { "rate": 3.9, "count": 120 }
}
```

## State Management

The Redux store in `src/app/store.js` combines two reducers:

- `product` (`src/features/product/productSlice.js`): `loading`, `products`, and `error`, driven by the `fetchProducts` async thunk.
- `cart` (`src/features/cart/caerSlice.js`): selected items, counters, totals, and checkout status, with the actions `addItem`, `removeItem`, `increase`, `decrease`, and `checkout`.

## Notes

- Filter values are stored in the URL under the exact parameter names `search` and `categoris`.
- Product categories shown in the sidebar are defined statically in `src/constant/list.js` and must match the API's category strings exactly.
- All prices are displayed in US dollars (`$`), matching the API data.
