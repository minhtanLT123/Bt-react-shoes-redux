import { createSlice } from "@reduxjs/toolkit";
import productsData from "../../data/data.json";

const productSlice = createSlice({
    name: "products",
    initialState: {
        list: productsData,
        selected: null,
    },
    reducers: {
        setSelectedProduct: (state, action) => {
            state.selected = action.payload;
        },
        clearSelectedProduct: (state) => {
            state.selected = null;
        }
    }
});

export const { setSelectedProduct, clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;
