import { Request, Response } from "express";
import Category from "../models/Category";
export const getCategories = async (
  req: Request,
  res: Response
) => {
  try {
    const categories = await Category.find();

    const filteredCategories = categories.filter(
      (category) => {
        if (!category.name) {
          return false;
        }

        return (
          category.name
            .toLowerCase()
            .trim() !== "all"
        );
      }
    );

    const uniqueCategories: typeof categories =
      [];

    filteredCategories.forEach(
      (category) => {
        const alreadyExists =
          uniqueCategories.find(
            (item) =>
              item.name
                .toLowerCase()
                .trim() ===
              category.name
                .toLowerCase()
                .trim()
          );

        if (!alreadyExists) {
          uniqueCategories.push(category);
        }
      }
    );

    return res.status(200).json({
      success: true,
      categories: uniqueCategories,
    });
  } catch (error) {
    console.log(
      "Get Categories Error:",
      error
    );
    return res.status(500).json({
      success: false,
      message: "Failed to get categories",
      categories: [],
    });
  }
};
export const createCategory = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, image } = req.body;

    if (!name || !image) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide name and image",
      });
    }

    if (
      name.toLowerCase().trim() ===
      "all"
    ) {
      return res.status(400).json({
        success: false,
        message:
          '"All" category cannot be created',
      });
    }

    const category =
      await Category.create({
        name,
        image,
      });

    return res.status(201).json({
      success: true,
      message:
        "Category created successfully",
      category,
    });
  } catch (error) {
    console.log(
      "Create Category Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Failed to create category",
    });
  }
};