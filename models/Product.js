import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sku: { type: String, required: true, unique: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    reorderLevel: { type: Number, default: 5, min: 0 },
    category: { type: String, trim: true, default: "General" },
    supplier: { type: String, trim: true, default: "Unknown" }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
