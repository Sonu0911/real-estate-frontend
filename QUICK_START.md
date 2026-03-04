# 🚀 Quick Start Guide

## Prerequisites Check
```bash
node -v  # Should be v14+
npm -v   # Should be v6+
```

## Backend Setup
```bash
# Terminal 1 - Backend
cd real-estate-backend
npm install
npm run dev
# Should run on http://localhost:5000
```

## Frontend Setup
```bash
# Terminal 2 - Frontend
cd real-estate-frontend
npm install
npm start
# Should open http://localhost:3000
```

## First Time Setup

### 1. Register Users (Use Postman or Frontend)

**Admin:**
```json
{
  "name": "Admin User",
  "email": "admin@test.com",
  "password": "admin123",
  "phone": "9876543210",
  "role": "admin"
}
```

**Seller:**
```json
{
  "name": "Builder ABC",
  "email": "seller@test.com",
  "password": "seller123",
  "phone": "9876543211",
  "role": "seller",
  "companyName": "ABC Constructions"
}
```

**Buyer:**
```json
{
  "name": "John Buyer",
  "email": "buyer@test.com",
  "password": "buyer123",
  "phone": "9876543212",
  "role": "buyer"
}
```

### 2. Seller Workflow (Postman/Backend)

1. Login as Seller → Get token
2. POST `/api/users/seller-payment` (amount: 5000)
3. Login as Admin → Get token
4. GET `/api/admin/users?role=seller` → Copy seller ID
5. PUT `/api/admin/sellers/{sellerId}/approval` (status: "approved")

### 3. Create Property (Postman/Backend)

1. Login as Seller (approved)
2. POST `/api/properties` with property data
3. Login as Admin
4. GET `/api/admin/properties?status=pending`
5. PUT `/api/admin/properties/{propertyId}/approval` (status: "approved")

### 4. Test Frontend

1. Go to http://localhost:3000/properties
2. Should see approved properties
3. Login as Buyer
4. Browse, favorite, book appointments

## Common Issues

**Backend not connecting:**
- Check MongoDB connection string in .env
- Ensure MongoDB is running

**Frontend not showing data:**
- Check if backend is running on port 5000
- Check browser console for errors
- Verify .env has correct API URL

**CORS errors:**
- Ensure backend CORS is configured for http://localhost:3000

## Quick Test Flow

1. Open http://localhost:3000
2. Click "Browse Properties"
3. If properties show → ✅ Working!
4. If empty → Need to create properties via backend

## Demo Credentials

**Buyer:**
- Email: buyer@test.com
- Password: buyer123

**Seller:**
- Email: seller@test.com
- Password: seller123

**Admin:**
- Email: admin@test.com
- Password: admin123