import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const LoanCard = ({ customer, onPayPress }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
    }).format(amount);
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.customerName}>{customer.customer_name}</Text>
        <View style={styles.accountBadge}>
          <Text style={styles.accountNumber}>{customer.account_number}</Text>
        </View>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Loan Amount</Text>
          <Text style={styles.value}>{formatCurrency(customer.loan_amount)}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Issue Date</Text>
          <Text style={styles.value}>{formatDate(customer.issue_date)}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Interest Rate</Text>
          <Text style={styles.value}>{customer.interest_rate}% p.a.</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Tenure</Text>
          <Text style={styles.value}>{customer.tenure} months</Text>
        </View>

        <View style={[styles.detailRow, styles.emiRow]}>
          <Text style={styles.emiLabel}>EMI Due</Text>
          <Text style={styles.emiValue}>{formatCurrency(customer.emi_due)}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.payButton} 
        onPress={() => onPayPress(customer)}
      >
        <Text style={styles.payButtonText}>Pay EMI</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  customerName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a2e',
    flex: 1,
  },
  accountBadge: {
    backgroundColor: '#e8f4fd',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  accountNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4a90d9',
  },
  detailsContainer: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
  },
  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a2e',
  },
  emiRow: {
    backgroundColor: '#fff8e6',
    marginHorizontal: -8,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginTop: 8,
  },
  emiLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#f59e0b',
  },
  emiValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#f59e0b',
  },
  payButton: {
    backgroundColor: '#4a90d9',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default LoanCard;
