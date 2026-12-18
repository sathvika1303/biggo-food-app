
import { createSlice } from "@reduxjs/toolkit";

let cartSlice = createSlice({
    name: "cart",
    initialState: [],

    reducers: {

        // Add to Cart
        addToCart: (state, action) => {
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                state.push(finalObject);
            }
        },

        // Remove from Cart
        removeFromCart: (state, action) => {
            let itemindex = state.findIndex(
                item => item.name === action.payload.name
            );

            if (itemindex !== -1) {
                state.splice(itemindex, 1);
            }
        },

        // Increment Quantity
        increment: (state, action) => {
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            }
        },

        // Decrement Quantity
        decrement: (state, action) => {
            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem && existingItem.quantity > 1) {
                existingItem.quantity -= 1;
            }
        },

        // Clear Entire Cart
        clearCart: () => {
            return [];
        }

    }
});

// Export Reducer
export default cartSlice.reducer;

// Export Actions
export const {
    addToCart,
    removeFromCart,
    increment,
    decrement,
    clearCart
} = cartSlice.actions;
