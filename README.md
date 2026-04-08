# ShopLite — FSD Practical

## Quick Start

### 1. Backend
```
cd backend
npm install
node server.js
```
Runs on: http://localhost:5000

### 2. Frontend
```
cd frontend
npm install
npm run dev
```
Runs on: http://localhost:5173

---

## What Works
- Register / Login with JWT
- Browse products (auto-seeded on first run)
- Search and filter by category
- Add to cart, update qty, remove
- Checkout with 3-step form
- Payment mock API (success + failure)
- Orders saved to MongoDB
- View past orders on My Orders page
- Protected routes (checkout/orders need login)

## Test Payment Failure
Use card number: `0000000000000000`

## API Endpoints
| Method | URL | Auth | Description |
|--------|-----|------|-------------|
| POST | /api/auth/register | No | Register |
| POST | /api/auth/login | No | Login |
| GET | /api/auth/profile | Yes | Profile |
| GET | /api/products | No | All products |
| GET | /api/products/:id | No | One product |
| POST | /api/products | Yes | Add product |
| DELETE | /api/products/:id | Yes | Delete product |
| POST | /api/payment/checkout | Yes | Mock payment |
| POST | /api/orders | Yes | Place order |
| GET | /api/orders/myorders | Yes | My orders |
