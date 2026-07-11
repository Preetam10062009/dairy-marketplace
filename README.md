# Dairy Marketplace 🥛

A secure platform for buying and selling dairy products with verified food safety certificates and Indian currency (INR) support.

## Features

- ✅ Food Safety Certificate Verification
- 💳 Indian Rupee (INR) Payment Gateway
- 👥 Buyer & Seller Authentication
- 📦 Product Listing & Management
- ⭐ Rating & Review System
- 🔐 Secure Transactions
- 📱 Responsive Design
- 🛠️ Admin Dashboard

## Tech Stack

### Frontend
- HTML5, CSS3, JavaScript
- React.js (optional upgrade)
- Responsive Bootstrap Framework

### Backend
- Node.js with Express.js
- MongoDB Database
- JWT Authentication
- Razorpay Payment Gateway

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB
- Git

### Backend Setup

```bash
cd backend
npm install
cp .env.example .env
# Update .env with your credentials
npm start
```

### Frontend Setup

```bash
cd frontend
# Serve using any HTTP server or open index.html directly
```

## Environment Variables

Create a `.env` file in the backend directory:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/dairy-marketplace
JWT_SECRET=your_jwt_secret_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
NODE_ENV=development
```

## Key Features

### Food Safety Certificate Verification
- Sellers must upload valid FSSAI certificate
- Admin approval required before listing products
- Certificate validation with expiry tracking
- Automatic delisting of expired certificates

### Payment Gateway
- Integrated with Razorpay for INR transactions
- Multiple payment methods (UPI, Netbanking, Cards)
- Instant notifications
- Refund processing

### User Roles
- **Buyers**: Browse and purchase certified dairy products
- **Sellers**: List products after FSSAI verification
- **Admins**: Approve certificates and manage platform

## API Endpoints

See [API Documentation](./docs/API_DOCUMENTATION.md) for detailed endpoints.

## License

MIT License

## Contact

For support: support@dairymarketplace.com
