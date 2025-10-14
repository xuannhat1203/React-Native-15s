import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../slices/counter.slice';
import changeViewReducer from '../slices/changeView.slice';
import languageReducer from '../slices/languageSlice';
import favoriteUserReducer from '../slices/favoriteUser';
import randomReducer from '../slices/random.slice';
import positionReducer from '../slices/positionSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    changeView: changeViewReducer,
    language: languageReducer,
    favoriteUser: favoriteUserReducer,
    random: randomReducer,
    positions: positionReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
