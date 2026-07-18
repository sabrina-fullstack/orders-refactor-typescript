import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import orderRoutes from "./routes/orderRoutes.js";

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI as string;

mongoose
  .connect(uri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.error("Connection error:", error));

app.use("/api/v1/orders", orderRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});