# Basic Product API - Documentation Note

## 🛠️ Tech Stack

This e-commerce Product API is built using **Node.js** as the JavaScript runtime environment and **Express.js** as the web application framework. The API uses JSON file-based storage for data persistence and includes CORS middleware for cross-origin requests, making it suitable for frontend integration.

## 🚀 How to Run the Project

1. **Navigate to the project directory:**
   ```bash
   cd basic-product-api
   ```

2. **Install dependencies and start the server:**
   ```bash
   npm install && npm start
   ```

3. **Access the API:**
   - Server runs on `http://localhost:3001`
   - Health check: `http://localhost:3001/`

## 📝 Sample Requests

### Using cURL

**Get all products:**
```bash
curl -X GET http://localhost:3001/products
```

**Get product by ID:**
```bash
curl -X GET http://localhost:3001/products/1
```

**Filter by category:**
```bash
curl -X GET "http://localhost:3001/products?category=Apparel"
```

**Create new product:**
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

## 📋 Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| GET | `/products?category=Apparel` | Filter by category |
| POST | `/products` | Create new product |

## 🎯 Features

- ✅ RESTful API design
- ✅ Data validation for POST requests
- ✅ Error handling (404, 400, 500)
- ✅ CORS enabled
- ✅ Category filtering
- ✅ JSON-based data storage
- ✅ Comprehensive test suite included 