const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');
const Customer = require('../models/Customer');

// POST /payments - Allow customers to make a payment
router.post('/', async (req, res) => {
  try {
    const { account_number, payment_amount } = req.body;
    
    // Validate required fields
    if (!account_number || !payment_amount) {
      return res.status(400).json({
        success: false,
        error: 'Account number and payment amount are required'
      });
    }

    // Validate payment amount
    if (payment_amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Payment amount must be greater than 0'
      });
    }

    // Check if customer exists
    const customer = await Customer.getByAccountNumber(account_number);
    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Customer with this account number not found'
      });
    }

    // Create payment record
    const payment = await Payment.create({
      customer_id: customer.id,
      account_number,
      payment_amount,
      status: 'completed'
    });

    // Update remaining EMI due
    const newEmiDue = Math.max(0, customer.emi_due - payment_amount);
    await Customer.updateEmiDue(account_number, newEmiDue);

    res.status(201).json({
      success: true,
      message: 'Payment processed successfully',
      data: {
        payment_id: payment.id,
        account_number: payment.account_number,
        payment_amount: payment.payment_amount,
        payment_date: payment.payment_date,
        status: payment.status,
        remaining_emi_due: newEmiDue
      }
    });
  } catch (error) {
    console.error('Error processing payment:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to process payment'
    });
  }
});

// GET /payments/:account_number - Retrieve payment history for a specific account
router.get('/:account_number', async (req, res) => {
  try {
    const { account_number } = req.params;
    
    // Check if customer exists
    const customer = await Customer.getByAccountNumber(account_number);
    if (!customer) {
      return res.status(404).json({
        success: false,
        error: 'Customer with this account number not found'
      });
    }

    const payments = await Payment.getByAccountNumber(account_number);
    
    res.json({
      success: true,
      data: {
        account_number,
        customer_name: customer.customer_name,
        payments,
        total_payments: payments.length,
        total_amount_paid: payments.reduce((sum, p) => sum + parseFloat(p.payment_amount), 0)
      }
    });
  } catch (error) {
    console.error('Error fetching payment history:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve payment history'
    });
  }
});

module.exports = router;
