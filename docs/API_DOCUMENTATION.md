# API Documentation

## Base URL
`http://localhost:5000/api`

## Authentication Endpoints

### Register
- **POST** `/auth/register`
- Body: `{ name, email, password, phone, role }`
- Returns: `{ token, user }`

### Login
- **POST** `/auth/login`
- Body: `{ email, password }`
- Returns: `{ token, user }`

## Product Endpoints

### Get All Products
- **GET** `/products?category=milk&sort=price_asc`
- Returns: `{ count, products }`

### Get Product by ID
- **GET** `/products/:id`
- Returns: Product object

### Create Product (Seller)
- **POST** `/products`
- Headers: `x-user-id: userId`
- Body: `{ name, category, description, price, quantity, unit, certificate, images }`

## Certificate Endpoints

### Upload Certificate
- **POST** `/certificates`
- Headers: `x-user-id: userId`
- Body: `{ certificateNumber, certificateType, issuanceDate, expiryDate }`

### Approve Certificate (Admin)
- **PUT** `/certificates/:id/approve`

## Order Endpoints

### Create Order
- **POST** `/orders`
- Headers: `x-user-id: userId`
- Body: `{ products, totalAmount }`

### Get User Orders
- **GET** `/orders`
- Headers: `x-user-id: userId`

## Payment Endpoints

### Create Payment Order
- **POST** `/payments/create-order`
- Body: `{ amount, orderId }`
- Returns Razorpay order details

### Verify Payment
- **POST** `/payments/verify`
- Body: `{ razorpay_order_id, razorpay_payment_id, razorpay_signature, orderId }`

## Currency
All prices are in **Indian Rupees (INR) ₹**

## Features
- ✅ FSSAI Certificate Verification
- 💳 Razorpay Payment Gateway (INR)
- 👥 Buyer, Seller & Admin Roles
- 📦 Product Management
- ⭐ Reviews & Ratings
- 🔐 Secure Authentication (JWT)
