import mongoose, { Schema, Document } from "mongoose";

export interface IWishlist extends Document {
  userId: string;
  productId: string;
  title: string;
  image: string;
  price: number;
}

const wishlistSchema = new Schema(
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
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IWishlist>(
  "Wishlist",
  wishlistSchema
);