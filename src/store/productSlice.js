import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Fetch products
export const fetchProducts = createAsyncThunk("products/fetchAll", async () => {
  const res = await fetch("https://fakestoreapi.com/products");
  return res.json();
});

// Fetch categories
export const fetchCategories = createAsyncThunk("products/fetchCategories", async () => {
  const res = await fetch("https://fakestoreapi.com/products/categories");
  return res.json();
});

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    categories: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetchProducts
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      // fetchCategories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export default productSlice.reducer;
