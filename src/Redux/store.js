import { configureStore } from '@reduxjs/toolkit';
import themeReducer from './themesSlice';

export const store = configureStore({
  reducer: {
    theme: themeReducer,
  },
});
