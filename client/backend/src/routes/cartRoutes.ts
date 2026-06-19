import express from "express";
import {
  addToCart,
  getCart,
  removeFromCart,
} from "../controllers/cartController";

const router = express.Router();
router.post("/", addToCart);
router.get("/:userId", getCart);
router.delete("/:id", removeFromCart);
export default router;
