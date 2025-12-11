// Mock database for testing without PostgreSQL
// This simulates the database layer with in-memory data

let customers = [
  {
    id: 1,
    account_number: 'ACC001',
    customer_name: 'Rajesh Kumar',
    issue_date: '2024-01-15',
    interest_rate: 12.50,
    tenure: 24,
    emi_due: 15000.00,
    loan_amount: 300000.00,
    created_at: new Date('2024-01-15'),
  },
  {
    id: 2,
    account_number: 'ACC002',
    customer_name: 'Priya Sharma',
    issue_date: '2024-03-01',
    interest_rate: 11.75,
    tenure: 36,
    emi_due: 12500.00,
    loan_amount: 400000.00,
    created_at: new Date('2024-03-01'),
  },
  {
    id: 3,
    account_number: 'ACC003',
    customer_name: 'Amit Patel',
    issue_date: '2023-11-20',
    interest_rate: 13.00,
    tenure: 48,
    emi_due: 18000.00,
    loan_amount: 750000.00,
    created_at: new Date('2023-11-20'),
  },
  {
    id: 4,
    account_number: 'ACC004',
    customer_name: 'Sneha Reddy',
    issue_date: '2024-06-10',
    interest_rate: 10.50,
    tenure: 12,
    emi_due: 22000.00,
    loan_amount: 250000.00,
    created_at: new Date('2024-06-10'),
  },
  {
    id: 5,
    account_number: 'ACC005',
    customer_name: 'Mohammed Khan',
    issue_date: '2024-02-28',
    interest_rate: 12.00,
    tenure: 60,
    emi_due: 9500.00,
    loan_amount: 500000.00,
    created_at: new Date('2024-02-28'),
  },
];

let payments = [
  {
    id: 1,
    customer_id: 1,
    account_number: 'ACC001',
    payment_date: new Date('2024-02-15'),
    payment_amount: 15000.00,
    status: 'completed',
    customer_name: 'Rajesh Kumar',
  },
  {
    id: 2,
    customer_id: 1,
    account_number: 'ACC001',
    payment_date: new Date('2024-03-15'),
    payment_amount: 15000.00,
    status: 'completed',
    customer_name: 'Rajesh Kumar',
  },
];

let paymentIdCounter = 3;

const mockDb = {
  customers: {
    getAll: async () => customers,
    getByAccountNumber: async (accountNumber) =>
      customers.find((c) => c.account_number === accountNumber),
    updateEmiDue: async (accountNumber, newEmiDue) => {
      const customer = customers.find((c) => c.account_number === accountNumber);
      if (customer) {
        customer.emi_due = newEmiDue;
      }
      return customer;
    },
  },
  payments: {
    create: async (paymentData) => {
      const customer = customers.find((c) => c.account_number === paymentData.account_number);
      const payment = {
        id: paymentIdCounter++,
        customer_id: paymentData.customer_id,
        account_number: paymentData.account_number,
        payment_date: new Date(),
        payment_amount: paymentData.payment_amount,
        status: paymentData.status || 'completed',
        customer_name: customer?.customer_name,
      };
      payments.push(payment);
      return payment;
    },
    getByAccountNumber: async (accountNumber) =>
      payments.filter((p) => p.account_number === accountNumber),
  },
};

module.exports = mockDb;
