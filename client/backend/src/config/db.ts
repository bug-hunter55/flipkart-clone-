import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI missing");
    }

    await mongoose.connect(uri);

    console.log("MongoDB Connected Successfully");
    console.log("Database Name:",mongoose.connection.db?.databaseName);
  } catch (error) {
    console.error("MongoDB Connection Failed", error);
  }
};

export default connectDB;