import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  DayMode: true,
};
const ThemeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleMode: state => {
      state.DayMode = !state.DayMode; // Switch day/night
    },
  },
});

export const { toggleMode } = ThemeSlice.actions;
export default ThemeSlice.reducer;
