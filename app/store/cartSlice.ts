import { createSlice } from "@reduxjs/toolkit";
import { Product } from "../types/Product";
import type { RootState } from "../../app/store";

type cartStatus = {
  cart: Array<Product>;
};

const initialState: cartStatus = {
  cart: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      state.cart.push(action.payload);
    },
  },
});

export const { addToCart } = cartSlice.actions;
export const getCart = (state: RootState) => state.cart.cart;
export default cartSlice.reducer;
