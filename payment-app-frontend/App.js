import React, { useState } from 'react';
import { Modal, Alert, StyleSheet } from 'react-native';
import HomeScreen from './src/screens/HomeScreen';
import ConfirmationScreen from './src/screens/ConfirmationScreen';
import PaymentForm from './src/components/PaymentForm';
import { makePayment } from './src/services/api';

export default function App() {
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayPress = (customer) => {
    setSelectedCustomer(customer);
    setShowPaymentModal(true);
  };

  const handlePaymentSubmit = async (accountNumber, amount) => {
    setIsProcessing(true);
    try {
      const response = await makePayment(accountNumber, amount);
      if (response.success) {
        setPaymentInfo(response.data);
        setShowPaymentModal(false);
        setShowConfirmation(true);
      } else {
        Alert.alert('Payment Failed', response.error || 'Please try again');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Payment failed. Please try again.';
      Alert.alert('Error', errorMessage);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    setPaymentInfo(null);
    setSelectedCustomer(null);
  };

  const handleCancelPayment = () => {
    setShowPaymentModal(false);
    setSelectedCustomer(null);
  };

  if (showConfirmation && paymentInfo) {
    return (
      <ConfirmationScreen
        paymentInfo={paymentInfo}
        onClose={handleCloseConfirmation}
      />
    );
  }

  return (
    <>
      <HomeScreen onPayPress={handlePayPress} />
      
      <Modal
        visible={showPaymentModal}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCancelPayment}
      >
        {selectedCustomer && (
          <PaymentForm
            customer={selectedCustomer}
            onSubmit={handlePaymentSubmit}
            onCancel={handleCancelPayment}
            isLoading={isProcessing}
          />
        )}
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
});
