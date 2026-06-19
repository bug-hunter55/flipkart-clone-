import { Request, Response } from "express";
import Cart from "../models/Cart";
export const addToCart = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      userId,
      productId,
      title,
      image,
      price,
      quantity,} = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "User Id and Product Id are required",
      });
    }

    let cartItem = await Cart.findOne({
      userId,
      productId,
    });

    if (cartItem) {
      cartItem.quantity =
        (cartItem.quantity || 0) +
        (quantity || 1);

      await cartItem.save();
    } else {
      cartItem = await Cart.create({
        userId,
        productId,
        title,
        image,
        price,
        quantity: quantity || 1,
      });
    }

    const cart = await Cart.find({ userId });

    let totalAmount = 0;

    for (let i = 0; i < cart.length; i++) {
      const itemPrice = cart[i]?.price || 0;
      const itemQuantity = cart[i]?.quantity || 0;

      totalAmount =
        totalAmount +
        itemPrice * itemQuantity;
    }

    return res.status(200).json({
      success: true,
      cart,
      totalItems: cart.length,
      totalAmount,
    });
  } catch (error) {
    console.log("Add Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
export const getCart = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.params;

    const cart = await Cart.find({
      userId,
    });

    let totalAmount = 0;

    for (let i = 0; i < cart.length; i++) {
      const itemPrice = cart[i]?.price || 0;
      const itemQuantity = cart[i]?.quantity || 0;

      totalAmount =
        totalAmount +
        itemPrice * itemQuantity;
    }

    return res.status(200).json({
      success: true,
      cart,
      totalItems: cart.length,
      totalAmount,
    });
  } catch (error) {
    console.log("Get Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch cart",
      cart: [],
    });
  }
};


export const removeFromCart = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Cart Item Id is required",
      });
    }

    await Cart.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Item removed successfully",
    });
  } catch (error) {
    console.log("Delete Cart Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove item",
    });
  }
};