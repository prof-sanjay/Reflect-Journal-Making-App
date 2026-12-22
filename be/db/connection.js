import mongoose from "mongoose";

/**
 * ⚙️ connectDB()
 * Establishes a MongoDB connection using Mongoose.
 * Reads the connection string from MONGO_URI in .env (see .env.example).
 */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    if (!mongoURI) throw new Error("MONGO_URI is not set. Copy .env.example to .env and fill it in.");

    const conn = await mongoose.connect(mongoURI);

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1); // Exit process if DB fails
  }
};

export default connectDB;
