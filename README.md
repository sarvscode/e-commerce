# Mock E-Com Cart (MongoDB) — Vibe Commerce (Internship Assignment)

## Overview
This is a full-stack mock e-commerce cart using React (Vite) frontend and Node/Express backend with MongoDB (Mongoose). Supports adding/removing items, cart totals, and mock checkout with receipts.

## Quick start (local)

### Prerequisites
- Node.js (16+)
- MongoDB running locally OR a MongoDB Atlas connection string

### Backend
```bash
cd backend
npm install
# copy .env.example to .env and edit MONGO_URI if needed
cp .env.example .env
# (optional) seed products:
# 1) start backend: npm run dev
# 2) run: curl -X POST http://localhost:4000/api/products/seed
# start
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open frontend (Vite) at `http://localhost:5173` and ensure backend at `http://localhost:4000` or set `VITE_API_BASE`.

## Endpoints
- `GET /api/products`
- `POST /api/products/seed` (dev helper)
- `GET /api/cart`
- `POST /api/cart` `{ productId, qty }`
- `DELETE /api/cart/:id`
- `PATCH /api/cart/:id` `{ qty }`
- `POST /api/cart/checkout` `{ name, email }`

## Notes
- Backend reads `MONGO_URI` from `.env`; default points to local MongoDB.
- To use Atlas, set `MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/vibe-cart` in backend/.env
- The frontend uses `VITE_API_BASE` env var to point to backend.

## What I included
- Full backend with Mongoose models (Product, CartItem, Receipt)
- Frontend React app with Products grid, Cart view, Checkout modal
- README and .env.example



