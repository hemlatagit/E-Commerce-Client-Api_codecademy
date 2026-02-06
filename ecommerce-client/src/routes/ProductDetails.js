import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cart/cartSlice';
import API from '../apis/client';
import { Container, Typography, Button, CircularProgress } from '@material-ui/core';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProduct = async () => {
      const response = await API.get(`/products/${id}`);
      setProduct(response.data);
      setLoading(false);
    };
    getProduct();
  }, [id]);

  const handleAddToCart = () => {
  
    dispatch(addToCart({ productId: product.id, qty: 1 }));
    alert("Added to cart!");
  };

  if (loading) return <CircularProgress />;

  return (
    <Container style={{ marginTop: '50px' }}>
      <Typography variant="h3">{product.name}</Typography>
      <img src={product.image_url} alt={product.name} style={{ width: '300px' }} />
      <Typography variant="h5" color="secondary">${product.price}</Typography>
      <Button variant="contained" color="primary" onClick={handleAddToCart}>
        Add to Cart
      </Button>
    </Container>
  );
};

export default ProductDetails;