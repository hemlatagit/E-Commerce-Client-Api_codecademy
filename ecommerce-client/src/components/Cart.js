import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../store/cart/cartSlice';
import { Container, Typography, Button, List, ListItem, ListItemText, Divider } from '@material-ui/core';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const totalPrice = items.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    
    alert("Proceeding to Checkout...");
  };

  if (loading) return <Typography align="center">Loading Cart...</Typography>;

  return (
    <Container style={{ marginTop: '30px' }}>
      <Typography variant="h4" gutterBottom>Your Shopping Cart</Typography>
      {items.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          <List>
            {items.map((item) => (
              <React.Fragment key={item.id}>
                <ListItem>
                  <ListItemText 
                    primary={item.name} 
                    secondary={`Quantity: ${item.quantity} | Price: $${item.price}`} 
                  />
                  <Typography variant="body1">${(item.price * item.quantity).toFixed(2)}</Typography>
                </ListItem>
                <Divider />
              </React.Fragment>
            ))}
          </List>
          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <Typography variant="h5">Total: ${totalPrice.toFixed(2)}</Typography>
            <Button 
              variant="contained" 
              color="primary" 
              size="large" 
              onClick={handleCheckout}
              style={{ marginTop: '20px' }}
            >
              Checkout Now
            </Button>
          </div>
        </>
      )}
    </Container>
  );
};

export default Cart;