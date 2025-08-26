import { createSlice } from "@reduxjs/toolkit";

const initialState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    loadCart(state, action) {
      state.items = action.payload || [];
    },
    addToCart(state, action) {
      const product = action.payload;
      const existing = state.items.find(i => i.id === product.id);
      if (existing) {
        existing.qty += product.qty || 1;
      } else {
        state.items.push({ ...product, qty: product.qty || 1 });
      }
    },
    updateQuantity(state, action) {
      const { id, qty } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) item.qty = Math.max(1, qty);
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload);
    }
  }
});

export const { loadCart, addToCart, updateQuantity, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;
