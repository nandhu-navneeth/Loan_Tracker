const pool = require('../config/database');

const Customer = {
  // Get all customers with their loan details
  async getAll() {
    const [rows] = await pool.query(`
      SELECT 
        id,
        account_number,
        customer_name,
        issue_date,
        interest_rate,
        tenure,
        emi_due,
        loan_amount,
        created_at
      FROM customers
      ORDER BY created_at DESC
    `);
    return rows;
  },

  // Get customer by account number
  async getByAccountNumber(accountNumber) {
    const [rows] = await pool.query(`
      SELECT 
        id,
        account_number,
        customer_name,
        issue_date,
        interest_rate,
        tenure,
        emi_due,
        loan_amount,
        created_at
      FROM customers
      WHERE account_number = ?
    `, [accountNumber]);
    return rows[0];
  },

  // Update EMI due after payment
  async updateEmiDue(accountNumber, newEmiDue) {
    const [result] = await pool.query(`
      UPDATE customers
      SET emi_due = ?
      WHERE account_number = ?
    `, [newEmiDue, accountNumber]);
    return result;
  }
};

module.exports = Customer;
