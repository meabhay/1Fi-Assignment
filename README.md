# 1Fi Full Stack Developer Assignment

This repository contains a full-stack web application that displays product details and EMI options, built with a React frontend and a Node.js/Express backend.

## Tech Stack

- **Frontend:**
  - React
  - Tailwind CSS
  - React Router
  - Axios
- **Backend:**
  - Node.js
  - Express.js
- **Database:**
  - MongoDB with Mongoose

## Database Schema

The data is stored in a single `products` collection with variants and EMI plans embedded. The Mongoose schema is defined as follows:

```javascript
const EmiPlanSchema = new mongoose.Schema({
  monthly_payment: { type: Number, required: true },
  tenure_months: { type: Number, required: true },
  interest_rate: { type: Number, required: true },
  cashback: { type: Number, default: 0 },
});

const VariantSchema = new mongoose.Schema({
  name: { type: String, required: true }, // e.g., '256GB, Silver'
  color: { type: String, required: true },
  color_hex: { type: String, required: true },
  mrp: { type: Number, required: true },
  price: { type: Number, required: true },
  image_url: { type: String, required: true },
  emi_plans: [EmiPlanSchema],
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  variants: [VariantSchema],
});
```

## Setup and Run Instructions

### Prerequisites

- Node.js and npm
- A running MongoDB instance (local or cloud-based like MongoDB Atlas)

### 1. Backend Setup

a. **Navigate to the backend directory and install dependencies:**
   ```bash
   cd backend
   npm install
   ```

b. **Create an environment file:**
   Create a `.env` file in the `/backend` directory and add your MongoDB connection string and allowed frontend origins.
   ```
   MONGO_URI=your_mongodb_connection_string
   ALLOWED_ORIGINS=http://localhost:3001
   ```

c. **Start the backend server:**
   ```bash
   npm start
   ```
   The server will run on `http://localhost:3000`.

d. **Seed the database:**
   To populate the database with initial product data, run:
   ```bash
   curl -X POST http://localhost:3000/api/seed
   ```

### 2. Frontend Setup

a. **Navigate to the frontend directory and install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

b. **Create an environment file:**
   Create a `.env` file in the `/frontend` directory to specify the backend API URL.
   ```
   REACT_APP_API_URL=http://localhost:3000
   ```

c. **Start the frontend development server:**
   ```bash
   npm start
   ```
   The application will open automatically in your browser at `http://localhost:3001`.

## API Endpoints

### 1. Get All Products

- **Endpoint:** `GET /api/products`
- **Description:** Retrieves a simplified list of all products for the home page.
- **Example Response:**
  ```json
  [
    {
      "_id": "623b...",
      "name": "iPhone 17 Pro",
      "slug": "iphone-17-pro",
      "image_url": "/images/iphone-17-pro-black.jpg"
    },
    {
      "_id": "623c...",
      "name": "Samsung S24 Ultra",
      "slug": "samsung-s24-ultra",
      "image_url": "/images/s24-ultra-gray.jpg"
    }
  ]
  ```

### 2. Get a Single Product by Slug

- **Endpoint:** `GET /api/products/:slug`
- **Description:** Retrieves detailed information for a single product, including all its variants and EMI plans.
- **Example Request:** `GET /api/products/iphone-17-pro`

### 3. Seed the Database

- **Endpoint:** `POST /api/seed`
- **Description:** Clears all existing product data and populates the database with a predefined set of products. This is useful for development and testing.

