import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchCart } from '../store/cart/cartSlice';
import { Link } from 'react-router-dom';
import { Container, Typography, Button, List, ListItem, ListItemText } from '@material-ui/core';

const Cart = () => {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  return (
    <Container style={{ marginTop: '30px' }}>
      <Typography variant="h4">Your Shopping Cart</Typography>
      {items.length === 0 ? (
        <Typography>Your cart is empty.</Typography>
      ) : (
        <>
          <List>
            {items.map((item) => (
              <ListItem key={item.id} divider>
                <ListItemText primary={item.name} secondary={`Quantity: ${item.qty} - $${item.price}`} />
              </ListItem>
            ))}
          </List>
    
          <Button component={Link} to="/checkout" variant="contained" color="primary" fullWidth>
            Proceed to Checkout
          </Button>
        </>
      )}
    </Container>
  );
};

export default Cart;