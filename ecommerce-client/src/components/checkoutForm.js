import React from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { Button, Container, Typography } from '@material-ui/core';
import API from '../apis/client';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!stripe || !elements) return;

    const cardElement = elements.getElement(CardElement);
    const { token, error } = await stripe.createToken(cardElement);

    if (error) {
      console.log('[error]', error);
    } else {
      try {
        await API.post('/carts/mine/checkout', { paymentInfo: token.id });
        alert('Payment Successful!');
      } catch (err) {
        console.error('Payment Error', err);
      }
    }
  };

  return (
    <Container>
      <Typography variant="h6" gutterBottom>Payment Method</Typography>
      <form onSubmit={handleSubmit}>
        <CardElement />
        <Button 
          type="submit" 
          variant="contained" 
          color="primary" 
          disabled={!stripe}
          style={{ marginTop: '20px' }}
        >
          Pay Now
        </Button>
      </form>
    </Container>
  );
};

export default CheckoutForm;