import { createSlice } from "@reduxjs/toolkit";

const users = [
  { username: "Pranav", password: "1234", role: "USER", balance: 5000 },
  { username: "admin", password: "admin", role: "ADMIN", balance: 10000 },
];

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticated: false,
  },
  reducers: {
    login: (state, action) => {
      const { username, password } = action.payload;
      const foundUser = users.find(
        (u) => u.username === username && u.password === password
      );

      if (foundUser) {
        state.user = foundUser;
        state.isAuthenticated = true;
      } else {
        alert("Invalid credentials");
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;