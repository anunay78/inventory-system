import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config(); 

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI as string;
    if (!mongoUri) throw new Error("Mongo URI not found in env");

    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ DB connection error", err);
    process.exit(1);
  }
};
