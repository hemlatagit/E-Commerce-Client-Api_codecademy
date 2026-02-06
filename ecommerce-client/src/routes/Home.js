import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/products/productSlice';
import { addToCart } from '../store/cart/cartSlice'; 
import { Container, Grid, Card, CardMedia, CardContent, Typography, Button } from '@material-ui/core';
import { Link } from 'react-router-dom';

const Home = () => {
  const dispatch = useDispatch();
  const { all, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (productId) => {
    dispatch(addToCart({ product_id: productId, quantity: 1 }));
    alert("Item added to cart!"); 
  };

  if (loading) return <Typography align="center">Loading Products...</Typography>;

  return (
    <Container style={{ marginTop: '30px' }}>
      <Typography variant="h3" gutterBottom>Our Products</Typography>
      <Grid container spacing={4}>
        {all && all.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4}>
            <Card>
              <CardMedia
                style={{ height: '200px' }}
                image={product.image_url || 'https://via.placeholder.com/200'}
                title={product.name}
              />
              <CardContent>
                <Typography variant="h6">{product.name}</Typography>
                <Typography color="textSecondary">${product.price}</Typography>
                
                <Button 
                  onClick={() => handleAddToCart(product.id)}
                  variant="contained" 
                  color="secondary" 
                  fullWidth
                  style={{ marginTop: '10px' }}
                >
                  Add to Cart
                </Button>

                
                <Button 
                  component={Link} 
                  to={`/products/${product.id}`} 
                  variant="outlined" 
                  color="primary" 
                  fullWidth
                  style={{ marginTop: '10px' }}
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Home;