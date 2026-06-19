import express, {Request,Response,} from "express";
import {toggleWishlist,getWishlist,removeWishlistItem,} from "../controllers/wishlistController";
const router = express.Router();
router.get(
  "/test",
  (
    _req: Request,
    res: Response
  ) => {
    return res.status(200).json({
      success: true,
      message: "Wishlist Route Working",
    });
  }
);
router.get("/:userId",getWishlist);
router.post("/", toggleWishlist);
router.delete("/:id",removeWishlistItem);
export default router;