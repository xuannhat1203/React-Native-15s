import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface RandomState {
  randomNumber: number;
  randomString: string;
  history: number[];
}

const initialState: RandomState = {
  randomNumber: 0,
  randomString: '',
  history: [],
};

const randomSlice = createSlice({
  name: 'random',
  initialState,
  reducers: {
    generateRandomNumber: (state, action: PayloadAction<{ min: number; max: number }>) => {
      const { min, max } = action.payload;
      const randomNum = Math.floor(Math.random() * (max - min + 1)) + min;
      state.randomNumber = randomNum;
      state.history.push(randomNum);
    },
    generateRandomString: (state, action: PayloadAction<number>) => {
      const length = action.payload;
      const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
      let result = '';
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      state.randomString = result;
    },
    clearHistory: (state) => {
      state.history = [];
    },
  },
});

export const { generateRandomNumber, generateRandomString, clearHistory } = randomSlice.actions;
export default randomSlice.reducer;
