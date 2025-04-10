# Brush & Bloom E-commerce Project

An e-commerce application for art supplies and paintings built with Node.js and microservices architecture.

## Services

1. Product Service (Port 3000)
   - Manages products and cart functionality
   - Handles product display and shopping cart operations
   - Files:
     - server.js
     - package.json
     - api.js
     - cart.js
     - index.html
     - cart-page.html
     - seed.js (for initializing product data)

2. Auth Service (Port 3001)
   - Handles user authentication
   - Manages admin dashboard
   - Authentication Methods:
     - Users: Google OAuth authentication
     - Admin: Hardcoded credentials
       - Email: admin@brushandbloom.com
       - Password: admin123

3. Order Service (Port 3003)
   - Manages order processing
   - Handles order summary and tracking

## Authentication Details

### User Authentication
- Users can log in using Google Authentication
- No manual sign-up required
- Google OAuth handles user authentication securely

### Admin Authentication
- Admin login uses hardcoded credentials
- Email: admin@brushandbloom.com
- Password: admin123
- Provides access to admin dashboard for managing products

## Setup Instructions

1. Install dependencies for each service:
```bash
cd product-service && npm install
cd ../auth-service && npm install
cd ../order-service && npm install
```

2. Create `.env` files in each service directory with appropriate configurations

3. Start MongoDB service

4. Seed the initial product data:
```bash
cd product-service
node seed.js
```

5. Start each service:
```bash
# Terminal 1
cd product-service && npm start

# Terminal 2
cd auth-service && npm start

# Terminal 3
cd order-service && npm start
```

6. Access the application at http://localhost:3000

## Access Points

- Main Application: http://localhost:3000
- User Login: http://localhost:3001/login
- Admin Dashboard: http://localhost:3001/admin-dashboard.html (requires admin login)
