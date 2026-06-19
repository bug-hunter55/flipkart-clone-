import { Request, Response } from "express";
import Wishlist from "../models/Wishlist";
export const toggleWishlist = async (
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
    } = req.body;

    if (!userId || !productId) {
      return res.status(400).json({
        success: false,
        message: "User Id and Product Id are required",
      });
    }

    const existingItem = await Wishlist.findOne({
      userId,
      productId,
    });

    if (existingItem) {
      await Wishlist.findByIdAndDelete(
        existingItem._id
      );

      return res.status(200).json({
        success: true,
        message: "Item removed from wishlist",
      });
    }

    await Wishlist.create({
      userId,
      productId,
      title,
      image,
      price,
    });

    return res.status(200).json({
      success: true,
      message: "Item added to wishlist",
    });
  } catch (error) {
    console.log(
      "Wishlist Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
export const getWishlist = async (
  req: Request,
  res: Response
) => {
  try {
    const { userId } = req.params;

    const wishlist = await Wishlist.find({
      userId,
    });

    return res.status(200).json({
      success: true,
      wishlist,
      totalItems: wishlist.length,
    });
  } catch (error) {
    console.log(
      "Get Wishlist Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch wishlist",
      wishlist: [],
    });
  }
};
export const removeWishlistItem = async (
  req: Request,
  res: Response
) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Wishlist Item Id is required",
      });
    }

    await Wishlist.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "Item removed successfully",
    });
  } catch (error) {
    console.log(
      "Delete Wishlist Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to remove item",
    });
  }
};