import { createSlice } from "@reduxjs/toolkit";

// Load saved user info and login state from localStorage
const savedUser = JSON.parse(localStorage.getItem("user"));
const savedLoginStatus = JSON.parse(localStorage.getItem("isLoggedIn"));

const initialState = {
  user: savedUser || null,
  isLoggedIn: savedLoginStatus || false,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    login: (state, action) => {
      state.user = action.payload; // user info (ex: {name, email, id})
      state.isLoggedIn = true;
      localStorage.setItem("user", JSON.stringify(state.user));
      localStorage.setItem("isLoggedIn", true);
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      localStorage.removeItem("user");
      localStorage.removeItem("isLoggedIn");
    },
  },
});

export const { login, logout } = userSlice.actions;
export default userSlice.reducer;
