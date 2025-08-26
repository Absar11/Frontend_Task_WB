import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store, loadCartFromLocalStorage, saveCartToLocalStorage } from "./store";
import { loadCart } from "./store/cartSlice";
import App from "./App";
import "./index.css";

// Load cart state on startup
store.dispatch(loadCart(loadCartFromLocalStorage()));

// Subscribe to store changes and save cart to localStorage
store.subscribe(() => {
  saveCartToLocalStorage(store.getState()); 
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
