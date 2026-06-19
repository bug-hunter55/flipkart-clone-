import express, {Application,Request,Response} from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db";

import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";
import categoryRoutes from "./routes/categoryRoutes";
import cartRoutes from "./routes/cartRoutes";
import wishlistRoutes from "./routes/wishlistRoutes";

dotenv.config();
const app: Application = express();
connectDB();
app.use(cors());
app.use(express.json());

app.get(
  "/",
  ( _req: Request,res: Response) => {
    return res.send(
      "Backend Running Successfully"
    );
  }
);

app.get(
  "/api/test",
  ( _req: Request,res: Response) => {
    return res.status(200).json({
      success: true,
      message: "API Working",
    });
  }
);

app.use("/api/auth",authRoutes);
app.use( "/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/cart", cartRoutes);
app.use( "/api/wishlist",wishlistRoutes);
const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log( `Server running on port ${PORT}`);
});