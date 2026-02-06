import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../store/products/productSlice'; 

const Home = () => {
  const dispatch = useDispatch();
  const { all, loading } = useSelector((state) => state.products);

  useEffect(() => {
    
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) return <p>Loading products...</p>;

  return (
    <div>
      <h2>Our Products</h2>
      <div className="product-list">
        {all && all.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;