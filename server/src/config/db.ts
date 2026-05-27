import mongoose from "mongoose";
import { env } from "./env";

const connectDB = async () => {
  try {
    if (!env.MONGO_URI) {
      throw new Error(
        "MONGO_URI is not defined. Please add MONGO_URI to your .env file"
      );
    }

    const conn = await mongoose.connect(env.MONGO_URI);

    console.log(
      `MongoDB Connected: ${conn.connection.host}`
    );
  } catch (error) {
    console.error("Database Connection Error:", error);
    process.exit(1);
  }
};

export default connectDB;