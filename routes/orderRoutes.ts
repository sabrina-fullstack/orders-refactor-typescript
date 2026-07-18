import { Router } from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderByIdPut,
  updateOrderByIdPatch,
  deleteOrderById,
} from "../controllers/orderController.js";

const router = Router();

router.post("/", createOrder);
router.get("/", getAllOrders);
router.get("/:id", getOrderById);
router.put("/:id", updateOrderByIdPut);
router.patch("/:id", updateOrderByIdPatch);
router.delete("/:id", deleteOrderById);

export default router;
//Rappel important : comme pour Product, ces routes utilisent seulement "/" et "/:id" — sans préfixe /orders. C'est app.ts qui ajoutera ce préfixe au moment du "branchement".