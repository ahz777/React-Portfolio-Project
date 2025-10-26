import { configureStore } from "@reduxjs/toolkit";
import quoteReducer from "../features/quoteSlice";
import projectsReducer from "../features/projectsSlice";
import blogReducer from "../features/blogSlice";

const store = configureStore({
  reducer: {
    quote: quoteReducer,
    projects: projectsReducer,
    blog: blogReducer,
  },
});

export default store;
