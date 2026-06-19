import mongoose from "mongoose";

const cartSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },

    productId: {
      type: String,
      required: true,
    },

    title: {
      type: String,
    },

    image: {
      type: String,
    },

    price: {
      type: Number,
    },

    quantity: {
      type: Number,
      default: 1,
    },
  },
  {
    timestamps: true,
  }
);

const Cart = mongoose.model(
  "Cart",
  cartSchema
);

export default Cart;