// themeSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isDayMode: true,
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleMode: state => {
      state.isDayMode = !state.isDayMode;
    },
  },
});

export const { toggleMode } = themeSlice.actions;
export default themeSlice.reducer;
