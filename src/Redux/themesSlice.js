import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  DayMode: true,
};
const themesSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleMode: state => {
      state.DayMode = !state.DayMode; // Switch day/night
    },
  },
});

export const { toggleMode } = themesSlice.actions;
export default themesSlice.reducer;
