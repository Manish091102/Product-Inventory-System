# Product Inventory System (MERN)

A full-stack product inventory app with separate **Node.js/Express** backend and **React (Vite)** frontend.

## Features

- Add products (name, description, quantity, multiple categories)
- Unique product names (client + server validation)
- Paginated product listing with numbered pages
- Search by product name
- Multi-select category filter (products matching **any** selected category)
- Category tags, added-on date, delete with confirmation
- Categories seeded via script (no admin UI)

## Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [MongoDB](https://www.mongodb.com/) running locally (or a MongoDB Atlas URI)

## Project structure

```
Product Inventory System/
├── backend/          # Express + MongoDB API
└── frontend/         # React + Vite UI
```

## Setup

### 1. Backend

```bash
cd backend
npm install
```

Copy environment variables (or use the included `.env`):

```bash
# .env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/product_inventory
CLIENT_URL=http://localhost:5173
```

Seed categories and sample products (20 items):

```bash
npm run seed
```

Or run separately:

```bash
npm run seed:categories
npm run seed:products
```

Start the API:

```bash
npm run dev
```

API base: `http://localhost:5000/api`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` to the backend.

**Frontend routes:**

| Path | Page |
|------|------|
| `/` | Product listing (search, filters, pagination, delete) |
| `/add` | Add new product form |

Optional: set `VITE_API_URL=http://localhost:5000/api` in `frontend/.env` if not using the dev proxy.

## API endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/categories` | List all categories |
| GET | `/api/products` | List products (paginated, filterable) |
| POST | `/api/products` | Create product |
| DELETE | `/api/products/:id` | Delete product |

**Query params for GET `/api/products`:**

- `page` (default: 1)
- `limit` (default: 10, max: 50)
- `search` — case-insensitive name match
- `categories` — comma-separated category IDs (OR filter)

## Deploy to Vercel

See **[DEPLOYMENT.md](./DEPLOYMENT.md)** for step-by-step instructions (MongoDB Atlas, two Vercel projects, env variables).

## Production notes

- Indexes on product `name`, `categories`, and `createdAt` for query performance
- Server-side validation with `express-validator`
- Duplicate name handling via MongoDB unique index + error middleware
- Debounced search on the client to reduce API calls
