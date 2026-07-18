import { type Request, type Response } from "express";
import Order from "../models/OrderModel.js";

// CREATE
export const createOrder = async (req: Request, res: Response) => {
  try {
    const newOrder = await Order.create(req.body);
    res.status(201).json({ status: "success", data: newOrder });
  } catch (error) {
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};

// READ (tous)
export const getAllOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.find({});
    res.status(200).json({ status: "success", data: orders });
  } catch (error) {
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};

// READ (un seul)
export const getOrderById = async (req: Request, res: Response) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(200).json({ status: "success", data: order });
  } catch (error) {
    if ((error as any).name === "CastError") {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};

// UPDATE (PUT)
export const updateOrderByIdPut = async (req: Request, res: Response) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedOrder) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(200).json({ status: "success", data: updatedOrder });
  } catch (error) {
    if ((error as any).name === "CastError") {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};

// UPDATE (PATCH)
export const updateOrderByIdPatch = async (req: Request, res: Response) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedOrder) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(200).json({ status: "success", data: updatedOrder });
  } catch (error) {
    if ((error as any).name === "CastError") {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};

// DELETE
export const deleteOrderById = async (req: Request, res: Response) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(200).json({ status: "success", data: null });
  } catch (error) {
    if ((error as any).name === "CastError") {
      return res.status(404).json({ status: "fail", message: "Order not found" });
    }
    res.status(400).json({ status: "fail", message: (error as Error).message });
  }
};