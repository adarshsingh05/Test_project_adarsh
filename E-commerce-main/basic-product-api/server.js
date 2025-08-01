const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Load products data
const loadProducts = () => {
  try {
    const data = fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
};

// Save products data
const saveProducts = (products) => {
  try {
    fs.writeFileSync(
      path.join(__dirname, 'data', 'products.json'),
      JSON.stringify(products, null, 2)
    );
    return true;
  } catch (error) {
    console.error('Error saving products:', error);
    return false;
  }
};

// Generate unique ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Validation function
const validateProduct = (product) => {
  const errors = [];
  
  if (!product.title || product.title.trim().length < 3) {
    errors.push('Title must be at least 3 characters long');
  }
  
  if (!product.description || product.description.trim().length < 10) {
    errors.push('Description must be at least 10 characters long');
  }
  
  if (!product.price || isNaN(product.price) || product.price <= 0) {
    errors.push('Price must be a positive number');
  }
  
  if (!product.category || product.category.trim().length === 0) {
    errors.push('Category is required');
  }
  
  if (!product.imageUrl || product.imageUrl.trim().length === 0) {
    errors.push('Image URL is required');
  }
  
  return errors;
};

// Routes

// 1. GET /products - Get all products
app.get('/products', (req, res) => {
  try {
    const products = loadProducts();
    const { category } = req.query;
    
    let filteredProducts = products;
    
    // Filter by category if provided
    if (category) {
      filteredProducts = products.filter(product => 
        product.category.toLowerCase() === category.toLowerCase()
      );
    }
    
    res.json({
      success: true,
      count: filteredProducts.length,
      data: filteredProducts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching products',
      error: error.message
    });
  }
});

// 2. GET /products/:id - Get single product by ID
app.get('/products/:id', (req, res) => {
  try {
    const products = loadProducts();
    const product = products.find(p => p.id === req.params.id);
    
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    res.json({
      success: true,
      data: product
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching product',
      error: error.message
    });
  }
});

// 3. POST /products - Create new product (Bonus)
app.post('/products', (req, res) => {
  try {
    const products = loadProducts();
    const newProduct = req.body;
    
    // Validate the product data
    const validationErrors = validateProduct(newProduct);
    
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validationErrors
      });
    }
    
    // Generate unique ID
    newProduct.id = generateId();
    
    // Add default values
    newProduct.stock = newProduct.stock || 0;
    newProduct.rating = newProduct.rating || 0;
    
    // Add to products array
    products.push(newProduct);
    
    // Save to file
    if (saveProducts(products)) {
      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: newProduct
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error saving product'
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating product',
      error: error.message
    });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Product API is running! 🚀',
    endpoints: {
      'GET /products': 'Get all products',
      'GET /products/:id': 'Get product by ID',
      'GET /products?category=Apparel': 'Filter products by category',
      'POST /products': 'Create new product'
    }
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/`);
});

module.exports = app; 