import express, {Request,Response,} from "express";
import Product from "../models/Product";
const router = express.Router();
router.get("/", async (
    req: Request,
    res: Response
  ) => {
    try {
      const products =
        await Product.find();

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
        message:
          "Failed to fetch products",
      });
    }
  }
);

router.get(
  "/:id",
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const { id } = req.params;

      const product =
        await Product.findById(id);

      if (!product) {
        return res.status(404).json({
          success: false,
          message:
            "Product not found",
        });
      }

      return res.status(200).json({
        success: true,
        product,
      });
    } catch (error) {
      console.log(
        "Get Product Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to fetch product",
      });
    }
  }
);

router.post(
  "/",
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const {
        title,
        image,
        price,
        category,
        rating,
        description,
        brand,
        discount,
        inStock,
      } = req.body;

      const product =
        await Product.create({
          title,
          image,
          price,
          category,
          rating,
          description,
          brand,
          discount,
          inStock,
        });

      return res.status(201).json({
        success: true,
        message:
          "Product created successfully",
        product,
      });
    } catch (error) {
      console.log(
        "Create Product Error:",
        error
      );

      return res.status(500).json({
        success: false,
        message:
          "Failed to create product",
      });
    }
  }
);

export default router;