import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { loginUser } from '../store/auth/authSlice';
import { Container, TextField, Button, Typography, Divider } from '@material-ui/core';

const Login = () => {
  const [creds, setCreds] = useState({ email: '', password: '' });
  const dispatch = useDispatch();
  const history = useHistory();

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(creds));
    if (loginUser.fulfilled.match(result)) history.push('/');
  };

  const socialLogin = (provider) => {
    window.location.href = `http://localhost:5000/api/auth/${provider}`;
  };

  return (
    <Container maxWidth="xs" style={{ marginTop: '50px' }}>
      <Typography variant="h4">Login</Typography>
      <form onSubmit={handleLogin}>
        <TextField fullWidth label="Email" margin="normal" onChange={e => setCreds({...creds, email: e.target.value})} />
        <TextField fullWidth label="Password" type="password" margin="normal" onChange={e => setCreds({...creds, password: e.target.value})} />
        <Button fullWidth variant="contained" color="primary" type="submit">Login</Button>
      </form>
      
      <Divider style={{ margin: '20px 0' }} />
      
      <Button fullWidth variant="outlined" onClick={() => socialLogin('google')} style={{ marginBottom: '10px' }}>Login with Google</Button>
      <Button fullWidth variant="outlined" onClick={() => socialLogin('facebook')}>Login with Facebook</Button>
    </Container>
  );
};

export default Login;