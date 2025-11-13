import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
};

const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {
    loadproduct: (state, action) => {
      //here we can not call api
      state.products = action.payload;
    },
    loadlazyproduct: (state, action) => {
      state.products = [...state.products, ...action.payload];
    } 
  },
});

export const { loadproduct, loadlazyproduct } = productSlice.actions;
export default productSlice.reducer;
