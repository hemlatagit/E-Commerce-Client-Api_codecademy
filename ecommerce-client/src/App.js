import React from 'react';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';


import Orders from './routes/Orders'; 
import CheckoutForm from './components/checkoutForm'; 
import Header from './components/Header'; 
import Home from './routes/Home'; 
import Login from './routes/Login';
import Register from './routes/Register';
import PrivateRoute from './components/PrivateRoute'; 


const CartPlaceholder = () => <div style={{padding: '20px'}}><h2>Your Cart</h2><p>Cart functionality coming soon!</p></div>;

function App() {
  return (
    <Router>
      <div className="App">
        <Header /> 
        <Switch>
          <Route exact path="/" component={Home} />
          <Route path="/login" component={Login} />
          <Route path="/register" component={Register} />
          
          
          <PrivateRoute path="/cart" component={CartPlaceholder} />
          
          
          <PrivateRoute path="/checkout" component={CheckoutForm} />
          
          <PrivateRoute path="/orders" component={Orders} />
          
          <Redirect to="/" />
        </Switch>
      </div>
    </Router>
  );
}

export default App;