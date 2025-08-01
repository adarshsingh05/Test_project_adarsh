# Quick Setup Guide

## 🚀 Getting Started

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

4. **Test the API:**
   ```bash
   npm test
   ```

## 📋 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| GET | `/products?category=Apparel` | Filter by category |
| POST | `/products` | Create new product |

## 🧪 Testing

### Automated Tests
Run the automated test suite:
```bash
npm test
```

### Manual Testing
1. **Health Check:** `http://localhost:3001/`
2. **Get All Products:** `http://localhost:3001/products`
3. **Get Product by ID:** `http://localhost:3001/products/1`
4. **Filter by Category:** `http://localhost:3001/products?category=Apparel`

### Postman Collection
Import the `Product_API.postman_collection.json` file into Postman for easy testing.

## 📝 Sample cURL Commands

```bash
# Get all products
curl -X GET http://localhost:3001/products

# Get product by ID
curl -X GET http://localhost:3001/products/1

# Filter by category
curl -X GET "http://localhost:3001/products?category=Apparel"

# Create new product
curl -X POST http://localhost:3001/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Product",
    "description": "This is a detailed description",
    "price": 49.99,
    "category": "Electronics",
    "imageUrl": "https://example.com/image.jpg"
  }'
```

## ✅ Features Implemented

- ✅ GET `/products` - Return all products
- ✅ GET `/products/:id` - Return single product by ID
- ✅ GET `/products?category=Apparel` - Filter by category
- ✅ POST `/products` - Create new product with validation
- ✅ Data validation for all required fields
- ✅ Error handling (404, 400, 500)
- ✅ CORS enabled
- ✅ JSON-based data storage
- ✅ Comprehensive documentation
- ✅ Test suite included
- ✅ Postman collection provided

## 🎯 Tech Stack

- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **CORS**: Cross-origin resource sharing
- **File System**: JSON data storage
- **Axios**: HTTP client for testing 