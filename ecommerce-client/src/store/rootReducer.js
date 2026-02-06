import { combineReducers } from 'redux';
import authReducer from './auth/authSlice';
import productReducer from './products/productSlice'; 
import cartReducer from './cart/cartSlice'; 

const rootReducer = combineReducers({
  
  auth: authReducer,
  
  products: productReducer, 

  cart: cartReducer
});

export default rootReducer;