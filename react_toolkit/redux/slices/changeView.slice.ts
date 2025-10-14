import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ChangeViewState {
  currentView: 'list' | 'grid';
}

const initialState: ChangeViewState = {
  currentView: 'list',
};

const changeViewSlice = createSlice({
  name: 'changeView',
  initialState,
  reducers: {
    setView: (state, action: PayloadAction<'list' | 'grid'>) => {
      state.currentView = action.payload;
    },
    toggleView: (state) => {
      state.currentView = state.currentView === 'list' ? 'grid' : 'list';
    },
  },
});

export const { setView, toggleView } = changeViewSlice.actions;
export default changeViewSlice.reducer;
