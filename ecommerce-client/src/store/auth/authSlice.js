import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import API from '../../apis/client';

export const checkLoginStatus = createAsyncThunk('auth/checkStatus', async () => {
  const response = await API.get('/auth/logged_in');
  return response.data;
});
export const registerUser = createAsyncThunk('auth/register', async (creds, { rejectWithValue }) => {
  try {
    const response = await API.post('/auth/register', creds);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});
export const loginUser = createAsyncThunk('auth/login', async (creds, { rejectWithValue }) => {
  try {
    const response = await API.post('/auth/login', creds);
    return response.data;
  } catch (err) {
    return rejectWithValue(err.response.data);
  }
});


export const logoutUser = createAsyncThunk('auth/logout', async () => {
  await API.post('/auth/logout');
  return null;
});

const authSlice = createSlice({
  name: 'auth',
  initialState: { isAuthenticated: false, user: null, loading: true, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(checkLoginStatus.fulfilled, (state, action) => {
        state.isAuthenticated = action.payload.loggedIn;
        state.user = action.payload.user;
        state.loading = false;
      })
     
      .addCase(logoutUser.fulfilled, (state) => {
        state.isAuthenticated = false;
        state.user = null;
      })

         .addMatcher(
        (action) => [registerUser.fulfilled, loginUser.fulfilled].includes(action.type),
        (state, action) => {
          state.isAuthenticated = true;
          state.user = action.payload.user;
          state.loading = false;
        }
      );
      
  },
});

export default authSlice.reducer;