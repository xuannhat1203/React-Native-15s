import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface LanguageState {
  currentLanguage: string;
  availableLanguages: string[];
}

const initialState: LanguageState = {
  currentLanguage: 'vi',
  availableLanguages: ['vi', 'en'],
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.currentLanguage = action.payload;
    },
    addLanguage: (state, action: PayloadAction<string>) => {
      if (!state.availableLanguages.includes(action.payload)) {
        state.availableLanguages.push(action.payload);
      }
    },
  },
});

export const { setLanguage, addLanguage } = languageSlice.actions;
export default languageSlice.reducer;
