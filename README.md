# CraftedAura – Premium Furniture & Decor E-Commerce Platform

CraftedAura is a full-stack e-commerce platform designed for premium furniture and home décor shopping. The application provides a modern shopping experience with product browsing, category filtering, authentication, cart management, checkout, order tracking, and review functionality.

Built with a scalable architecture using React, Node.js, Express, PostgreSQL, and deployed on Render with Neon PostgreSQL.

---

## 🌐 Live Demo

### Frontend
https://crafted-aura-ecommerce.onrender.com

### Backend API
https://crafted-aura-api.onrender.com

---

## 📖 Project Overview

CraftedAura is a luxury furniture and décor marketplace where users can:

- Browse furniture collections
- Explore décor collections
- Search products instantly
- Filter products by category
- View detailed product information
- Add products to cart
- Buy products directly
- Place orders
- Track order status
- Manage bookings/orders
- Submit product reviews
- Create accounts and authenticate securely

The platform follows modern e-commerce practices and provides a clean, responsive, and premium user interface.

---

# ✨ Features

## Home Page

- Premium luxury landing page
- Featured categories section
- Collection showcase
- Why Choose CraftedAura section
- Responsive navigation
- Footer navigation
- Collection shortcuts

---

## Authentication System

### User Registration

- Create account
- Email-based registration
- Secure password storage
- Form validation

### User Login

- User authentication
- Protected routes
- Session persistence
- Automatic redirection

Protected actions require login:

- Add to Cart
- Buy Now
- Checkout
- My Bookings

---

## Furniture Collection

Categories include:

- Sofas
- Chairs
- Tables
- Storage
- Beds

Features:

- Category filtering
- Product search
- Product sorting
- Product listing
- Discount display
- Ratings display

---

## Decor Collection

Categories include:

- Vases
- Wall Decor
- Table Decor
- Lighting
- Planters

Features:

- Category filtering
- Product search
- Product sorting
- Responsive product grid

---

## Product Details

Each product contains:

- Product images
- Product title
- Category
- Description
- Ratings
- Reviews
- Quantity selector
- Price
- Discount information
- Add to Cart
- Buy Now

Tabs:

- Description
- Details
- Reviews

---

## Cart System

Features:

- Add products
- Remove products
- Update quantity
- Dynamic pricing
- Cart persistence
- Direct checkout

---

## Checkout System

Shipping Information:

- Full Name
- Phone Number
- Email
- Address
- City
- State
- Pincode

Payment Options:

- Cash On Delivery (COD)
- Google Pay
- PhonePe
- UPI Payment

Order Summary:

- Product information
- Quantity
- Shipping
- Total amount

---

## Order Management

Users can:

- View order history
- Open order details
- Track order status

Order Tracking Stages:

1. Pending
2. Confirmed
3. Processing
4. Shipped
5. Delivered

---

## Review System

Users can:

- Submit reviews
- View product reviews
- See ratings

---

## Search System

Implemented across:

- Furniture collection
- Decor collection

Features:

- Real-time filtering
- Fast product discovery

---

## Responsive Design

Designed for:

- Desktop
- Laptop
- Tablet
- Mobile devices

---

# 🛠️ Tech Stack

## Frontend

- React.js
- React Router
- Axios
- CSS3
- Responsive Design

## Backend

- Node.js
- Express.js

## Database

- PostgreSQL

## Cloud Services

- Neon PostgreSQL
- Render Deployment

## Authentication

- JWT Authentication
- Protected Routes

---

# 🏗️ System Architecture

Frontend (React)
↓
REST API (Express.js)
↓
PostgreSQL Database (Neon)

---

# 📂 Core Modules

## Authentication Module

Handles:

- Registration
- Login
- Logout
- Session Management

---

## Product Module

Handles:

- Product listing
- Product details
- Categories
- Search
- Filtering

---

## Cart Module

Handles:

- Add to cart
- Remove from cart
- Quantity management

---

## Checkout Module

Handles:

- Shipping information
- Payment method selection
- Order placement

---

## Orders Module

Handles:

- Order creation
- Order history
- Tracking status

---

## Reviews Module

Handles:

- Product reviews
- Product ratings

---

# 🔒 Protected Routes

The following routes require authentication:

- Add To Cart
- Buy Now
- Checkout
- Orders
- My Bookings

If an unauthenticated user attempts access, they are redirected to the Login page.

---

# 🗄️ Database Entities

### Users

- id
- name
- email
- password

### Products

- id
- name
- description
- category
- image
- price
- stock

### Categories

- id
- name

### Cart

- id
- user_id
- product_id
- quantity

### Orders

- id
- user_id
- total_amount
- status

### Reviews

- id
- user_id
- product_id
- rating
- review

---

# 🚀 Installation

## Clone Repository

```bash
git clone <your-repository-url>
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Backend Setup

```bash
cd backend
npm install
npm start
```

---

# ⚙️ Environment Variables

Backend `.env`

```env
PORT=5000

DATABASE_URL=your_neon_database_url

JWT_SECRET=your_secret_key
```

---

# 📡 API Features

Authentication APIs

- Register User
- Login User

Products APIs

- Get Products
- Get Product By ID
- Filter Products

Cart APIs

- Add Item
- Update Quantity
- Delete Item

Orders APIs

- Create Order
- Get Orders
- Get Order Details

Reviews APIs

- Add Review
- Get Reviews

---

# 📈 Future Enhancements

The following upgrades are planned for the next version:

### Payment Gateway Integration

- Razorpay
- Stripe
- PayPal

### WhatsApp Integration

- Order Confirmation
- Shipping Updates
- Delivery Notifications

### Admin Dashboard

- Product Management
- Category Management
- Inventory Management
- Order Management

### Advanced Features

- Wishlist
- Coupon System
- Invoice Generation
- Email Notifications
- Product Recommendations
- Analytics Dashboard

### Performance Improvements

- Redis Caching
- Image Optimization
- Lazy Loading
- CDN Support

---

# 🎯 Learning Outcomes

Through this project I gained hands-on experience with:

- Full Stack Development
- React Application Architecture
- REST API Development
- PostgreSQL Database Design
- Authentication Systems
- E-Commerce Workflows
- Deployment and Production Hosting
- State Management
- Route Protection
- Real-world Project Development

---

## 👨‍💻 Author

Mahesh Reddy

B.Tech CSE – Mohan Babu University

Passionate about Full Stack Development, Scalable Web Applications, and Building Real-World Software Products.

GitHub:
https://github.com/Maheswara2456

Project Repository:
https://github.com/Maheswara2456/crafted-aura-ecommerce

---

# ⭐ Project Status

Current Version: v1.0

Status: Active Development

Upcoming Version:

- WhatsApp Integration
- Online Payments
- Admin Dashboard
- Advanced Product Management
- Production-Level Enhancements

---

CraftedAura – Handcrafted. Premium. Timeless.
