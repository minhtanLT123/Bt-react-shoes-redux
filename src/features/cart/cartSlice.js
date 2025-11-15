import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        items: [],
        isOpen: false,
    },
    reducers: {
        toggleCart: (state) => {
            state.isOpen = !state.isOpen;
        },

        addToCart: (state, action) => {
            const product = action.payload;
            const existing = state.items.find((item) => item.id === product.id);

            if (existing) {
                existing.quantity += 1;
            } else {
                state.items.push({ ...product, quantity: 1 });
            }
        },

        increaseQty: (state, action) => {
            const item = state.items.find((p) => p.id === action.payload);
            if (item) item.quantity += 1;
        },

        decreaseQty: (state, action) => {
            const item = state.items.find((p) => p.id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
        },

        removeItem: (state, action) => {
            state.items = state.items.filter((p) => p.id !== action.payload);
        },
    }
});

export const { toggleCart, addToCart, increaseQty, decreaseQty, removeItem } =
    cartSlice.actions;

export default cartSlice.reducer;
