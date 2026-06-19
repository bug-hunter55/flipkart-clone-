import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "../models/Product";

dotenv.config();

const seedProducts = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      console.log("MONGO_URI not found");
      process.exit(1);
    }

    await mongoose.connect(mongoUri);

    console.log("Database Connected");

    await Product.deleteMany({});

    const products = [
      {
        title: "iPhone 15",
        image:
          "https://m.media-amazon.com/images/I/71d7rfSl0wL._SX679_.jpg",
        price: 79999,
        category: "Mobiles",
        rating: 4.8,
        description: "Apple iPhone 15",
      },
      {
        title: "Samsung Galaxy S24",
        image:
          "https://m.media-amazon.com/images/I/71WcjsOVOmL._SX679_.jpg",
        price: 69999,
        category: "Mobiles",
        rating: 4.7,
        description: "Samsung flagship smartphone",
      },
      {
        title: "MacBook Air M3",
        image:
          "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SX679_.jpg",
        price: 114999,
        category: "Laptops",
        rating: 4.9,
        description: "Apple MacBook Air M3",
      },
    ];

    await Product.insertMany(products);

    console.log("Products Seeded Successfully");

    process.exit(0);
  } catch (error) {
    console.log("Seed Error:", error);

    process.exit(1);
  }
};

seedProducts();