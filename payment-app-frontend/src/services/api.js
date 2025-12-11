import axios from 'axios';

// API Base URL - Update this for production
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.93.74.151:3000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all customers with loan details
export const getCustomers = async () => {
  try {
    const response = await api.get('/customers');
    return response.data;
  } catch (error) {
    console.error('Error fetching customers:', error);
    throw error;
  }
};

// Get customer by account number
export const getCustomerByAccountNumber = async (accountNumber) => {
  try {
    const response = await api.get(`/customers/${accountNumber}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching customer:', error);
    throw error;
  }
};

// Make a payment
export const makePayment = async (accountNumber, paymentAmount) => {
  try {
    const response = await api.post('/payments', {
      account_number: accountNumber,
      payment_amount: parseFloat(paymentAmount),
    });
    return response.data;
  } catch (error) {
    console.error('Error making payment:', error);
    throw error;
  }
};

// Get payment history
export const getPaymentHistory = async (accountNumber) => {
  try {
    const response = await api.get(`/payments/${accountNumber}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching payment history:', error);
    throw error;
  }
};

export default api;
