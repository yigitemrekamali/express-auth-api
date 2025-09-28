import * as dotenv from "dotenv";
dotenv.config();
import express, { Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import { register, login } from "./routes/auth";

const app = express();
app.use(express.json());
app.post("/register", register);
app.post("/login", login);

const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/authdb";
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB connected successfully! 🟢");

    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT} 🚀`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
