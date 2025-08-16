import { configureStore } from "@reduxjs/toolkit";

import productReducer from "../features/product/productSlice";
import cartReducer from "../features/cart/caerSlice"

const store = configureStore({
  reducer: {
    product: productReducer,
    cart:cartReducer
  },
});

export default store;
