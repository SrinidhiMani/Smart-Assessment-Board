import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    theme: localStorage.getItem("sab_theme") || "dark",
    language: localStorage.getItem("sab_lang") || "en",
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("sab_theme", state.theme);
    },
    setLanguage(state, action) {
      state.language = action.payload;
      localStorage.setItem("sab_lang", action.payload);
    },
  },
});

export const { toggleTheme, setLanguage } = uiSlice.actions;
export default uiSlice.reducer;

