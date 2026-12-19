const mongoose = require("mongoose");

const PRODUCT_CATEGORIES = [
  "women",
  "men",
  "electronics",
  "beauty",
  "home-living",
  "accessories",
  "sports",
  "kids",
  "gifts",
];

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [120, "Product name must be at most 120 characters"],
    },

    description: {
      type: String,
      required: [true, "Product description is required"],
      trim: true,
      maxlength: [2000, "Description must be at most 2000 characters"],
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    compareAtPrice: {
      type: Number,
      min: [0, "Compare-at price cannot be negative"],
      default: null,
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true,
      lowercase: true,
      enum: {
        values: PRODUCT_CATEGORIES,
        message: "Invalid product category",
      },
      index: true,
    },

    image: {
      type: String,
      trim: true,
      default: "",
    },

    rating: {
      type: Number,
      min: [0, "Rating cannot be below 0"],
      max: [5, "Rating cannot be above 5"],
      default: 0,
    },

    reviewCount: {
      type: Number,
      min: [0, "Review count cannot be negative"],
      default: 0,
    },

    badge: {
      type: String,
      trim: true,
      default: "",
    },

    stock: {
      type: Number,
      min: [0, "Stock cannot be negative"],
      default: 0,
    },

    features: {
      type: [String],
      default: [],
    },

    // Catalogue position — drives the default "featured" ordering.
    // New products land at the end of the catalogue until an admin reorders them.
    position: {
      type: Number,
      min: [0, "Position cannot be negative"],
      default: Number.MAX_SAFE_INTEGER,
      index: true,
    },
  },
  {
    timestamps: true,

    toJSON: { virtuals: true },
  },
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
module.exports.PRODUCT_CATEGORIES = PRODUCT_CATEGORIES;
