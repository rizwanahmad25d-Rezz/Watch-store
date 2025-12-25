import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Product name is required"],
    trim: true,
    maxlength: [100, "Product name cannot exceed 100 characters"],
  },
  description: {
    type: String,
    required: [true, "Product description is required"],
    maxlength: [1000, "Description cannot exceed 1000 characters"],
  },
  price: {
    type: Number,
    required: [true, "Product price is required"],
    min: [0, "Price cannot be negative"],
  },
  originalPrice: {
    type: Number,
    min: [0, "Original price cannot be negative"],
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  brand: {
    type: String,
    required: true,
    trim: true,
  },

  images: [
    {
      url: { type: String, required: true },
      publicId: { type: String, required: true },
      width: Number,
      height: Number,
    },
  ],

  // ✅ Match with Admin Dashboard field name
  countInStock: {
    type: Number,
    default: 0,
    min: 0,
  },

  inStock: {
    type: Boolean,
    default: true,
  },

  features: [{ type: String }],

  specifications: {
    movement: { type: String, default: "" },
    caseMaterial: { type: String, default: "" },
    bandMaterial: { type: String, default: "" },
    waterResistance: { type: String, default: "" },
    diameter: { type: String, default: "" },
    warranty: { type: String, default: "2 years" },
  },

  isFeatured: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  sku: { type: String, unique: true, sparse: true },
  slug: { type: String, unique: true, required: true },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

// ✅ Automatically mark "inStock" based on "countInStock"
ProductSchema.pre("save", function (next) {
  this.updatedAt = Date.now();

  // Mark inStock as true if countInStock > 0
  this.inStock = this.countInStock > 0;

  // Generate SKU if not present
  if (!this.sku) {
    this.sku = `WATCH-${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;
  }

  // Generate slug automatically if not provided
  if (!this.slug && this.name) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  }

  next();
});

export default mongoose.models.Product ||
  mongoose.model("Product", ProductSchema);
