import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface User {
  id: string;
  name: string;
  email: string;
}

interface FavoriteUserState {
  favoriteUsers: User[];
}

const initialState: FavoriteUserState = {
  favoriteUsers: [],
};

const favoriteUserSlice = createSlice({
  name: 'favoriteUser',
  initialState,
  reducers: {
    addFavoriteUser: (state, action: PayloadAction<User>) => {
      const existingUser = state.favoriteUsers.find(user => user.id === action.payload.id);
      if (!existingUser) {
        state.favoriteUsers.push(action.payload);
      }
    },
    removeFavoriteUser: (state, action: PayloadAction<string>) => {
      state.favoriteUsers = state.favoriteUsers.filter(user => user.id !== action.payload);
    },
    clearFavoriteUsers: (state) => {
      state.favoriteUsers = [];
    },
  },
});

export const { addFavoriteUser, removeFavoriteUser, clearFavoriteUsers } = favoriteUserSlice.actions;
export default favoriteUserSlice.reducer;
