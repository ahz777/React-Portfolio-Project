import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://api.quotable.io";

export const fetchRandomQuote = createAsyncThunk("/quotes/random", async (_, thunkAPI) => {
  try {
    const response = await axios.get(API_URL);
    return {
      content: response.data.content,
      author: response.data.author,
    };
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response?.data?.message || "Failed to fetch quote");
  }
});

const quoteSlice = createSlice({
  name: "quote",
  initialState: {
    content: "",
    author: "",
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRandomQuote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRandomQuote.fulfilled, (state, action) => {
        state.loading = false;
        state.content = action.payload.content;
        state.author = action.payload.author;
      })
      .addCase(fetchRandomQuote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default quoteSlice.reducer;
