# Maaniwears - Online Shoe Store

A modern, object-oriented e-commerce platform built with Next.js, featuring a complete authentication system and shopping cart functionality.

##  Architecture Overview

This project has been refactored to follow Object-Oriented Programming (OOP) principles, making it more maintainable, scalable, and organized.

### Core Classes

#### 1. **User Class** (`classes/User.js`)
- Handles user authentication and management
- **Methods:**
  - `createUser(userData)` - Register new users
  - `authenticateUser(email, password)` - Login users
  - `getUserById(userId)` - Retrieve user by ID
  - `updateUser(userId, updateData)` - Update user profile
  - `hashPassword(password)` - Static method for password hashing
  - `comparePassword(password, hashedPassword)` - Static method for password comparison

#### 2. **Cart Class** (`classes/Cart.js`)
- Manages shopping cart operations
- **Methods:**
  - `addItem(itemCode, name, qty, price, size, variant, img, description)` - Add items to cart
  - `removeItem(itemCode)` - Remove items from cart
  - `updateQuantity(itemCode, qty)` - Update item quantities
  - `clear()` - Clear entire cart
  - `getCartSummary()` - Get cart summary with totals
  - `loadFromStorage()` / `saveToStorage()` - Persistence methods

#### 3. **Product Class** (`classes/Product.js`)
- Handles product management and operations
- **Methods:**
  - `createProduct(productData)` - Create new products
  - `getAllProducts(filters)` - Get products with filtering
  - `getProductById(productId)` - Get specific product
  - `searchProducts(searchTerm)` - Search products
  - `getProductsByCategory(category)` - Filter by category
  - `updateStock(productId, quantity)` - Update inventory

#### 4. **AuthManager Class** (`classes/AuthManager.js`)
- Manages authentication state and operations
- **Methods:**
  - `login(email, password)` - User login
  - `register(userData)` - User registration
  - `logout()` - User logout
  - `getCurrentUser()` - Get current user
  - `isAuthenticated()` - Check authentication status
  - `isAdmin()` - Check admin privileges

#### 5. **Store Class** (`classes/Store.js`)
- Main application state manager
- **Methods:**
  - `initialize()` - Initialize the store
  - `loadProducts()` - Load product data
  - `searchProducts(query)` - Search functionality
  - `getState()` - Get current store state
  - Cart and auth operations delegation

##  Authentication System

### Features
- **Secure Password Hashing** using bcryptjs
- **JWT Token Authentication** for session management
- **Form Validation** with real-time feedback
- **Persistent Sessions** using localStorage
- **Admin Role Support** for privileged operations

### API Endpoints
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `PUT /api/auth/update-profile` - Update user profile

## 🛒 Shopping Cart System

### Features
- **Persistent Cart** using localStorage
- **Real-time Updates** with automatic subtotal calculation
- **Quantity Management** with add/remove functionality
- **Cart Summary** with item count and total
- **Clear Cart** functionality

##  UI/UX Improvements

### Branding
- **Maaniweras** branding throughout the application
- Custom logo and brand identity
- Consistent color scheme and typography

### Components
- **Responsive Design** for all screen sizes
- **Loading States** for better user experience
- **Toast Notifications** for user feedback
- **Form Validation** with error messages
- **Smooth Animations** using Framer Motion

##  Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB database
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd online_show_store-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

##  Project Structure

```
online_show_store-main/
├── classes/                 # OOP Classes
│   ├── User.js             # User management
│   ├── Cart.js             # Shopping cart
│   ├── Product.js          # Product management
│   ├── AuthManager.js      # Authentication
│   └── Store.js            # Main store
├── components/             # React components
├── pages/                  # Next.js pages
│   ├── api/               # API endpoints
│   │   └── auth/          # Authentication APIs
│   ├── login.jsx          # Login page
│   ├── signup.jsx         # Registration page
│   └── _app.jsx           # Main app component
├── models/                 # Database models
├── public/                 # Static assets
│   └── maaniweras-logo.png # Brand logo
└── styles/                 # CSS styles
```

## 🔧 Key Features

### Object-Oriented Design
- **Encapsulation** - Data and methods are bundled together
- **Inheritance** - Classes can extend functionality
- **Polymorphism** - Different implementations for similar operations
- **Abstraction** - Complex operations are simplified through interfaces

### Security
- **Password Hashing** with bcryptjs
- **JWT Token** authentication
- **Input Validation** and sanitization
- **Secure API** endpoints

### Performance
- **Optimized Cart** operations
- **Efficient State Management**
- **Lazy Loading** for better performance
- **Caching** strategies

## 🛠️ Technologies Used

- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Node.js, MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **State Management:** Custom OOP classes
- **UI/UX:** Framer Motion, React Icons
- **Notifications:** React Toastify

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following OOP principles
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 🤝 Support

For support and questions, please contact the development team.

---

**Maaniweras** - Where Style Meets Comfort
