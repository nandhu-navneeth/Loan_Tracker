const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// GET /customers - Retrieve loan details of all customers
router.get('/', async (req, res) => {
  try {
    const customers = await Customer.getAll();
    res.json({
      success: true,
      data: customers,
      count: customers.length
    });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve customers'
    });
  }
});

// GET /customers/:account_number - Retrieve loan details for specific customer
router.get('/:account_number', async (req, res) => {
  try {
    const { account_number } = req.params;
    const customer = await Customer.getByAccountNumber(account_number);
    
    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }
    
    res.json({
      success: true,
      data: customer
    });
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve customer'
    });
  }
});

module.exports = router;
