import { createSlice } from "@reduxjs/toolkit";

const saved = localStorage.getItem("sab_user");

const initialState = {
  token: localStorage.getItem("sab_token") || null,
  user: saved ? JSON.parse(saved) : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("sab_token", action.payload.token);
      localStorage.setItem("sab_user", JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem("sab_token");
      localStorage.removeItem("sab_user");
      localStorage.removeItem("sab_attempt");
    },
  },
});

export const { setAuth, logout } = authSlice.actions;
export default authSlice.reducer;

