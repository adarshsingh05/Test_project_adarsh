# Basic Product API

A RESTful API for managing products in an e-commerce platform built with Node.js and Express.

## 🛠️ Tech Stack

- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework for Node.js
- **CORS**: Cross-Origin Resource Sharing middleware
- **File System**: JSON-based data storage

## 🚀 How to Run the Project

1. **Navigate to the project directory:**
   ```bash
   cd basic-product-api
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Access the API:**
   - Server will run on `http://localhost:3001`
   - Health check: `http://localhost:3001/`

## 📚 API Documentation

### Base URL
```
http://localhost:3001
```

### Endpoints

#### 1. GET /products
Returns a list of all products.

**URL:** `GET /products`

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": "1",
      "title": "Wireless Bluetooth Headphones",
      "description": "High-quality wireless headphones with noise cancellation",
      "price": 99.99,
      "category": "Electronics",
      "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
      "stock": 50,
      "rating": 4.5
    }
  ]
}
```

#### 2. GET /products/:id
Returns a single product by ID.

**URL:** `GET /products/1`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Wireless Bluetooth Headphones",
    "description": "High-quality wireless headphones with noise cancellation",
    "price": 99.99,
    "category": "Electronics",
    "imageUrl": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    "stock": 50,
    "rating": 4.5
  }
}
```

#### 3. GET /products?category=Apparel
Filter products by category.

**URL:** `GET /products?category=Apparel`

**Response:**
```json
{
  "success": true,
  "count": 4,
  "data": [
    {
      "id": "2",
      "title": "Cotton T-Shirt",
      "category": "Apparel",
      // ... other fields
    }
  ]
}
```

#### 4. POST /products (Bonus)
Create a new product with data validation.

**URL:** `POST /products`

**Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "New Product",
  "description": "This is a detailed description of the new product",
  "price": 49.99,
  "category": "Electronics",
  "imageUrl": "https://example.com/image.jpg",
  "stock": 25,
  "rating": 4.0
}
```

**Response:**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": {
    "id": "generated-id",
    "title": "New Product",
    "description": "This is a detailed description of the new product",
    "price": 49.99,
    "category": "Electronics",
    "imageUrl": "https://example.com/image.jpg",
    "stock": 25,
    "rating": 4.0
  }
}
```

## 📝 Sample Requests

### Using cURL

#### Get all products:
```bash
curl -X GET http://localhost:3001/products
```

#### Get product by ID:
```bash
curl -X GET http://localhost:3001/products/1
```

#### Filter by category:
```bash
curl -X GET "http://localhost:3001/products?category=Apparel"
```

#### Create new product:
```bash
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Product",
    "description": "This is a detailed description of the new product",
    "price": 49.99,
    "category": "Electronics",
    "imageUrl": "https://example.com/image.jpg",
    "stock": 25,
    "rating": 4.0
  }'
```

### Using Postman

1. **Get all products:**
   - Method: `GET`
   - URL: `http://localhost:3001/products`

2. **Get product by ID:**
   - Method: `GET`
   - URL: `http://localhost:3001/products/1`

3. **Filter by category:**
   - Method: `GET`
   - URL: `http://localhost:3001/products?category=Apparel`

4. **Create new product:**
   - Method: `POST`
   - URL: `http://localhost:3001/products`
   - Headers: `Content-Type: application/json`
   - Body (raw JSON):
   ```json
   {
     "title": "New Product",
     "description": "This is a detailed description of the new product",
     "price": 49.99,
     "category": "Electronics",
     "imageUrl": "https://example.com/image.jpg",
     "stock": 25,
     "rating": 4.0
   }
   ```

## 🔍 Data Validation (POST /products)

The API validates the following fields when creating a new product:

- **title**: Must be at least 3 characters long
- **description**: Must be at least 10 characters long
- **price**: Must be a positive number
- **category**: Required field
- **imageUrl**: Required field

## 📊 Available Categories

- Electronics
- Apparel
- Home & Kitchen

## 🎯 Features

- ✅ RESTful API design
- ✅ JSON-based data storage
- ✅ Data validation
- ✅ Error handling
- ✅ CORS enabled
- ✅ Category filtering
- ✅ Product creation with validation
- ✅ Health check endpoint

## 🚨 Error Responses

### 404 - Product Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 400 - Validation Error
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    "Title must be at least 3 characters long",
    "Price must be a positive number"
  ]
}
```

### 500 - Server Error
```json
{
  "success": false,
  "message": "Error fetching products",
  "error": "Error details"
}
``` 