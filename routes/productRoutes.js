import express from "express";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/").get(protect, getProducts).post(protect, createProduct);
router.route("/:id").put(protect, updateProduct).delete(protect, deleteProduct);

export default router;
