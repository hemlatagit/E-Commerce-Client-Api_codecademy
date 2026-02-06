import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux'; 
import { useHistory, Link } from 'react-router-dom';
import { registerUser } from '../store/auth/authSlice'; 
import { Container, TextField, Button, Typography } from '@material-ui/core';

const Register = () => {
  const [creds, setCreds] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const history = useHistory();
  
  const { error } = useSelector((state) => state.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(creds));
    
    if (registerUser.fulfilled.match(result)) {
      history.push('/');
    }
  };

  return (
    <Container maxWidth="xs" style={{ marginTop: '50px' }}>
      <Typography variant="h4" gutterBottom>Create Account</Typography>
      
      <form onSubmit={handleSubmit}>
        <TextField 
          fullWidth 
          label="Email" 
          name="email" 
          variant="outlined"
          margin="normal" 
          onChange={e => setCreds({...creds, email: e.target.value})} 
        />
        <TextField 
          fullWidth 
          label="Password" 
          name="password" 
          type="password" 
          variant="outlined"
          margin="normal" 
          onChange={e => setCreds({...creds, password: e.target.value})} 
        />
        
        
        {error && (
          <Typography color="error" variant="body2" style={{ marginTop: '10px' }}>
            {error}
          </Typography>
        )}

        <Button 
          fullWidth 
          variant="contained" 
          color="primary" 
          type="submit" 
          style={{ marginTop: '20px' }}
        >
          Register
        </Button>
      </form>

      <Typography style={{ marginTop: '20px' }}>
        Already have an account? <Link to="/login" style={{ textDecoration: 'none' }}>Login</Link>
      </Typography>
    </Container>
  );
};

export default Register;