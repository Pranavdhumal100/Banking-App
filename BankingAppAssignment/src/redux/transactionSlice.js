import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTransactions = createAsyncThunk(
  "transactions/fetchTransactions",
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, type: "DEPOSIT", amount: 1000 },
          { id: 2, type: "WITHDRAW", amount: 500 },
          { id: 3, type: "DEPOSIT", amount: 2000 },
        ]);
      }, 2000);
    });
  }
);

const transactionSlice = createSlice({
  name: "transactions",
  initialState: {
    data: [],
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      });
  },
});

export default transactionSlice.reducer;