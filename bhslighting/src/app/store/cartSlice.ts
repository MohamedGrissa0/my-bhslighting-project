import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface CartItem {
  _id: string;
  name: string;
  price: number;
  image: string;
  variants?: { [key: string]: string };
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) =>
          item._id === action.payload._id &&
          JSON.stringify(item.variants) === JSON.stringify(action.payload.variants)
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart: (
      state,
      action: PayloadAction<{ id: string; variants?: { [key: string]: string } }>
    ) => {
      const filteredItems = state.items.filter(
        (item) =>
          item._id !== action.payload.id ||
          JSON.stringify(item.variants) !== JSON.stringify(action.payload.variants)
      );
      // Replace array contents instead of reassigning
      state.items.splice(0, state.items.length, ...filteredItems);
    },
    clearCart: (state) => {
      state.items.length = 0;
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
