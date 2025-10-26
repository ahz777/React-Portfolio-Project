import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "https://dev.to/api/articles?username=ahz777";

export const fetchBlogPosts = createAsyncThunk("blog/fetchBlogPosts", async (_, thunkAPI) => {
  try {
    const response = await axios.get(API_URL);
    return response.data.map((post) => ({
      id: post.id,
      title: post.title,
      publishedAt: post.published_at,
      description: post.description,
      url: post.url,
    }));
  } catch (error) {
    return thunkAPI.rejectWithValue("Failed to load blog posts");
  }
});

const blogSlice = createSlice({
  name: "blog",
  initialState: {
    posts: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBlogPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchBlogPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default blogSlice.reducer;
