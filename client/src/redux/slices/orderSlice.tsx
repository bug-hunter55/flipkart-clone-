import { createSlice } from "@reduxjs/toolkit";

interface Order {
  id: number;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}

interface OrdersState {
  orders: Order[];
}

const initialState: OrdersState = {
  orders: [],
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,

  reducers: {
    addOrder: (state, action) => {
      state.orders.push(action.payload);
    },

    clearOrders: (state) => {
      state.orders = [];
    },
  },
});

export const {
  addOrder,
  clearOrders,
} = ordersSlice.actions;

export default ordersSlice.reducer;