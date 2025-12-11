const pool = require('../config/database');

const Payment = {
  // Create a new payment
  async create(paymentData) {
    const { customer_id, account_number, payment_amount, status = 'completed' } = paymentData;
    const [result] = await pool.query(`
      INSERT INTO payments (customer_id, account_number, payment_amount, status)
      VALUES (?, ?, ?, ?)
    `, [customer_id, account_number, payment_amount, status]);
    
    // Get the inserted payment
    const [rows] = await pool.query('SELECT * FROM payments WHERE id = ?', [result.insertId]);
    return rows[0];
  },

  // Get payments by account number
  async getByAccountNumber(accountNumber) {
    const [rows] = await pool.query(`
      SELECT 
        p.id,
        p.account_number,
        p.payment_date,
        p.payment_amount,
        p.status,
        c.customer_name
      FROM payments p
      JOIN customers c ON p.customer_id = c.id
      WHERE p.account_number = ?
      ORDER BY p.payment_date DESC
    `, [accountNumber]);
    return rows;
  },
};

module.exports = Payment;
