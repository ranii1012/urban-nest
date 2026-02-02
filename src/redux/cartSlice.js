import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  total: 0,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setCart: (state, action) => {
      state.products = action.payload;
      state.total = action.payload.reduce((sum, item) => sum + item.price * item.qty, 0);
    },
    addProduct: (state, action) => {
      state.products.push(action.payload);
      state.total += action.payload.price * action.payload.qty;
    },
  },
});

export const { setCart, addProduct } = cartSlice.actions;
export default cartSlice.reducer;
