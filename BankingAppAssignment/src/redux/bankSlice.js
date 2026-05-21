import { createSlice } from "@reduxjs/toolkit";

const initialBalances = {
  user1: 5000,
  admin: 10000,
};

const bankSlice = createSlice({
  name: "bank",
  initialState: {
    balance: 0,
  },
  reducers: {
    setInitialBalance: (state, action) => {
      const username = action.payload;
      state.balance = initialBalances[username] || 0;
    },

    deposit: (state, action) => {
      state.balance += Number(action.payload);
    },

    withdraw: (state, action) => {
      const amount = Number(action.payload);

      if (state.balance >= amount) {
        state.balance -= amount;
      } else {
        alert("Insufficient Balance");
      }
    },
  },
});

export const { setInitialBalance, deposit, withdraw } = bankSlice.actions;
export default bankSlice.reducer;