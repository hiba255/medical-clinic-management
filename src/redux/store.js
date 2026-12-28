import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice.js';

// Le store global : state.auth contient { user, token }
export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
