# 🛒 HU-store — Full-Stack Ecommerce App

Amazon-style ecommerce website built with **Node.js + Express + MongoDB + Vanilla JS**

---

## 📁 Project Structure

```
ecommerce/
├── models/
│   ├── User.js         # User schema (bcrypt hashed passwords)
│   ├── Product.js      # Product schema with reviews
│   └── Order.js        # Order schema with user reference
├── routes/
│   ├── userRoutes.js   # Signup, Login, Profile
│   ├── productRoutes.js# CRUD + search/filter + reviews
│   └── orderRoutes.js  # Place & view orders (protected)
├── middleware/
│   └── auth.js         # JWT protect middleware
├── public/
│   ├── index.html      # Homepage with hero + products grid
│   ├── product.html    # Product detail page
│   ├── cart.html       # Shopping cart
│   ├── checkout.html   # Checkout with address + payment
│   ├── orders.html     # My orders
│   ├── wishlist.html   # Wishlist
│   ├── app.js          # Shared frontend logic
│   └── style.css       # Amazon-style CSS
├── server.js           # Express app entry
├── seed.js             # Database seeder (12 products)
├── .env                # Environment variables
└── package.json
```

---

## 🚀 Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Make sure MongoDB is running
```bash
# On Mac/Linux
mongod

# Or with brew:
brew services start mongodb-community
```

### 3. Seed the database with products
```bash
npm run seed
```

### 4. Start the server
```bash
# Development (auto-restart)
npm run dev

# Production
npm start
```

### 5. Open in browser
```
http://localhost:3000
```

---

## 🔑 Features

- **Authentication** — Signup/Login with JWT tokens, bcrypt password hashing
- **Product Catalog** — 12 real products with images, descriptions, ratings
- **Search & Filter** — Search by name, filter by category, sort by price/rating
- **Product Detail** — Image gallery, reviews, add to cart/wishlist
- **Shopping Cart** — Quantity control, remove items, real-time total
- **Wishlist** — Save items, move to cart
- **Checkout** — Shipping address, payment method selection
- **Orders** — View order history with status tracking
- **Responsive** — Works on mobile, tablet, desktop

---

## 🔒 Security

- Passwords hashed with bcrypt (10 salt rounds)
- JWT authentication with 7-day expiry
- Protected routes (orders require valid token)
- Input validation on all routes
- Error handling on all async operations

---

## 📡 API Endpoints

### Users
- `POST /api/users/signup` — Create account
- `POST /api/users/login` — Login → returns JWT
- `GET /api/users/profile` — Get profile (protected)

### Products
- `GET /api/products` — All products (supports ?search=, ?category=, ?sort=, ?featured=)
- `GET /api/products/categories` — List all categories
- `GET /api/products/:id` — Single product
- `POST /api/products/:id/review` — Add review (protected)

### Orders
- `POST /api/orders` — Place order (protected)
- `GET /api/orders/myorders` — My orders (protected)
- `GET /api/orders/:id` — Order detail (protected)

---

## 🌱 Product Categories Seeded
- Electronics (MacBook, iPhone, iPad, Sony Headphones, Samsung TV, Kindle, Logitech Mouse)
- Fashion (Nike Air Max, Levi's Jeans)
- Home & Kitchen (Instant Pot, Nespresso)
- Books (Atomic Habits)

## Author 
- Created by Um e Habiba 
