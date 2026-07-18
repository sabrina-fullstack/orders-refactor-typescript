import mongoose, { Schema, model } from "mongoose";

const orderSchema = new Schema({
  productName: {
    type: String,
    required: true,
  },
  quantity: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
});

export default model("Order", orderSchema);