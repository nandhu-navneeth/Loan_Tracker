require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Import routes
const customersRoutes = require('./routes/customers');
const paymentsRoutes = require('./routes/payments');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Payment Collection API is running',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/customers', customersRoutes);
app.use('/payments', paymentsRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Payment Collection API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      customers: 'GET /customers',
      customer: 'GET /customers/:account_number',
      makePayment: 'POST /payments',
      paymentHistory: 'GET /payments/:account_number'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
