import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";
import searchReducer from "./searchSlice";
import productReducer from "./productSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    search: searchReducer,
    products: productReducer,
  },
});

const CART_KEY = "whatbytes_cart";

export function saveCartToLocalStorage(state) {
  try {
    const items = state.cart.items;
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (err) {
    console.error("Save cart failed", err);
  }
}

export function loadCartFromLocalStorage() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}
