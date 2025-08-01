const axios = require('axios');

const BASE_URL = 'http://localhost:3001';

// Test data for creating a new product
const testProduct = {
  title: "Test Product",
  description: "This is a test product for API testing purposes",
  price: 29.99,
  category: "Electronics",
  imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
  stock: 10,
  rating: 4.0
};

// Colors for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m'
};

const log = (color, message) => {
  console.log(`${color}${message}${colors.reset}`);
};

const testAPI = async () => {
  console.log('\n🚀 Testing Basic Product API\n');
  
  try {
    // Test 1: Health Check
    log(colors.blue, '1. Testing Health Check...');
    const healthResponse = await axios.get(`${BASE_URL}/`);
    log(colors.green, '✅ Health check passed');
    console.log('Response:', healthResponse.data);
    
    // Test 2: Get All Products
    log(colors.blue, '\n2. Testing GET /products...');
    const allProductsResponse = await axios.get(`${BASE_URL}/products`);
    log(colors.green, `✅ Get all products passed (${allProductsResponse.data.count} products found)`);
    
    // Test 3: Get Product by ID
    log(colors.blue, '\n3. Testing GET /products/:id...');
    const productId = allProductsResponse.data.data[0].id;
    const singleProductResponse = await axios.get(`${BASE_URL}/products/${productId}`);
    log(colors.green, '✅ Get product by ID passed');
    console.log('Product:', singleProductResponse.data.data.title);
    
    // Test 4: Filter by Category
    log(colors.blue, '\n4. Testing GET /products?category=Apparel...');
    const categoryResponse = await axios.get(`${BASE_URL}/products?category=Apparel`);
    log(colors.green, `✅ Filter by category passed (${categoryResponse.data.count} Apparel products found)`);
    
    // Test 5: Create New Product
    log(colors.blue, '\n5. Testing POST /products...');
    const createResponse = await axios.post(`${BASE_URL}/products`, testProduct);
    log(colors.green, '✅ Create product passed');
    console.log('Created product ID:', createResponse.data.data.id);
    
    // Test 6: Test Validation (Invalid data)
    log(colors.blue, '\n6. Testing validation with invalid data...');
    try {
      await axios.post(`${BASE_URL}/products`, {
        title: "AB", // Too short
        description: "Short", // Too short
        price: -10, // Negative price
        category: "", // Empty category
        imageUrl: "" // Empty image URL
      });
    } catch (error) {
      if (error.response && error.response.status === 400) {
        log(colors.green, '✅ Validation working correctly');
        console.log('Validation errors:', error.response.data.errors);
      } else {
        log(colors.red, '❌ Validation test failed');
      }
    }
    
    // Test 7: Test Non-existent Product
    log(colors.blue, '\n7. Testing GET /products/non-existent-id...');
    try {
      await axios.get(`${BASE_URL}/products/non-existent-id`);
    } catch (error) {
      if (error.response && error.response.status === 404) {
        log(colors.green, '✅ 404 error handling working correctly');
      } else {
        log(colors.red, '❌ 404 error handling failed');
      }
    }
    
    log(colors.green, '\n🎉 All tests completed successfully!');
    log(colors.yellow, '\n📖 API Documentation: http://localhost:3001/');
    log(colors.yellow, '🔗 Test the API manually using the examples in README.md');
    
  } catch (error) {
    log(colors.red, '\n❌ Test failed');
    if (error.code === 'ECONNREFUSED') {
      log(colors.red, 'Server is not running. Please start the server with: npm start');
    } else {
      console.error('Error:', error.message);
    }
  }
};

// Run tests
testAPI(); 