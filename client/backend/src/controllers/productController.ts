import { Request, Response } from "express";
import Product from "../models/Product";
export const getProducts = async (
  req: Request,
  res: Response
) => {
  try {
    const products = await Product.find();

    return res.status(200).json({
      success: true,
      products,
    });
  } catch (error) {
    console.log(
      "Get Products Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};