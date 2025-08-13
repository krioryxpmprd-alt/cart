# API Contracts & Backend Implementation Plan

## Overview
This document outlines the API contracts, data models, and integration plan for transitioning from mock data to a full-stack implementation with MongoDB backend and Stripe payment processing.

## 1. API Contracts

### Products API
- **GET /api/products** - Get all products with optional filtering
  - Query params: category, search, minPrice, maxPrice, inStock, sortBy
  - Response: Array of product objects

- **GET /api/products/:id** - Get single product details
  - Response: Product object with full details

### Categories API  
- **GET /api/categories** - Get all product categories
  - Response: Array of category objects

### Cart API (if implementing server-side cart)
- **POST /api/cart/add** - Add item to cart
- **GET /api/cart** - Get cart contents
- **PUT /api/cart/update** - Update cart item quantity
- **DELETE /api/cart/remove/:itemId** - Remove item from cart

### Orders API
- **POST /api/orders** - Create new order
  - Body: Order details, customer info, payment intent
  - Response: Order confirmation

- **GET /api/orders/:id** - Get order details
- **GET /api/orders** - Get user's order history (with authentication)

### Payment API (Stripe Integration)
- **POST /api/payment/create-intent** - Create Stripe payment intent
  - Body: Order amount, currency, metadata
  - Response: Client secret for frontend payment

- **POST /api/payment/confirm** - Confirm payment completion
- **POST /api/webhooks/stripe** - Handle Stripe webhooks

### File Upload API
- **POST /api/upload** - Handle pet photo uploads for customization
  - Response: File URL for storage

## 2. Data Models

### Product Schema
```javascript
{
  _id: ObjectId,
  name: String,
  category: String,
  price: Number,
  originalPrice: Number,
  description: String,
  images: [String], // Array of image URLs
  sizes: [String],
  colors: [String],
  rating: Number,
  reviews: Number,
  inStock: Boolean,
  features: [String],
  createdAt: Date,
  updatedAt: Date
}
```

### Order Schema
```javascript
{
  _id: ObjectId,
  orderNumber: String,
  customerId: String, // For future user auth
  customerInfo: {
    firstName: String,
    lastName: String,
    email: String,
    phone: String,
    shippingAddress: Object,
    billingAddress: Object
  },
  items: [{
    productId: ObjectId,
    name: String,
    price: Number,
    quantity: Number,
    customization: {
      size: String,
      color: String,
      text: String,
      font: String,
      uploadedImageUrl: String
    }
  }],
  pricing: {
    subtotal: Number,
    shipping: Number,
    tax: Number,
    discount: Number,
    total: Number
  },
  paymentStatus: String, // pending, paid, failed
  orderStatus: String, // pending, processing, shipped, delivered
  stripePaymentIntentId: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Category Schema
```javascript
{
  _id: ObjectId,
  id: String,
  name: String,
  slug: String,
  createdAt: Date
}
```

## 3. Mock Data Migration Plan

### Current Mock Data in `/frontend/src/data/mock.js`:
- **Products:** 12 products across 5 categories
- **Categories:** shirts, hoodies, necklaces, phonecases, accessories
- **Cart Management:** Local storage based cart system
- **Fonts:** Font options for customization

### Migration Strategy:
1. **Database Seeding:** Import all mock products into MongoDB
2. **Frontend Updates:** Replace mock data calls with API calls
3. **Cart Integration:** Keep local storage cart, sync with backend on checkout
4. **File Upload:** Implement actual file upload for pet photos
5. **Payment Processing:** Replace mock checkout with real Stripe integration

## 4. Frontend & Backend Integration

### Changes Required in Frontend:
- Replace `mockProducts` imports with API calls
- Update `cartManager` to sync with backend on checkout
- Implement actual file upload for pet photos
- Replace mock payment with Stripe Elements
- Add loading states and error handling

### API Integration Points:
1. **HomePage.jsx:** Fetch products from `/api/products`
2. **ProductDetails.jsx:** Fetch single product from `/api/products/:id`
3. **CheckoutPage.jsx:** Create order via `/api/orders` and process payment
4. **File Upload:** Handle pet photo uploads via `/api/upload`

## 5. Stripe Integration Details

### Payment Flow:
1. User completes checkout form
2. Frontend calls `/api/payment/create-intent` with order details
3. Backend creates Stripe Payment Intent and returns client secret
4. Frontend uses Stripe Elements to collect payment
5. On successful payment, create order in database
6. Handle webhooks for payment confirmation

### Required Stripe Configuration:
- Payment Intent API for secure payments
- Webhooks for payment status updates
- Metadata to link payments with orders

## 6. File Upload Strategy

### Pet Photo Customization:
- Accept image uploads in product customization
- Store files in `/uploads` directory or cloud storage
- Validate file types and sizes
- Return file URL for storage in order customization

## 7. Environment Variables Required

### Backend (.env):
- `STRIPE_SECRET_KEY` - Stripe secret key
- `STRIPE_WEBHOOK_SECRET` - Webhook endpoint secret
- `MONGO_URL` - Already configured
- `DB_NAME` - Already configured
- `UPLOAD_DIR` - File upload directory

### Frontend (.env):
- `REACT_APP_STRIPE_PUBLIC_KEY` - Stripe publishable key
- `REACT_APP_BACKEND_URL` - Already configured

## 8. Testing Strategy

### Backend Testing:
- Test all API endpoints with sample data
- Verify Stripe integration with test keys
- Test file upload functionality
- Validate order creation workflow

### Frontend Integration Testing:
- Test product loading and display
- Verify cart functionality with backend
- Test complete checkout flow with Stripe
- Test file upload for pet photos

## Implementation Priority:
1. ✅ Frontend with mock data (COMPLETED)
2. 🔄 Backend API development with MongoDB
3. 🔄 Stripe payment integration
4. 🔄 Frontend-backend integration
5. 🔄 File upload implementation
6. 🔄 Testing and optimization