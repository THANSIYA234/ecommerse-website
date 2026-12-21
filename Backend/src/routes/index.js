const express = require("express");
const authRoutes = require("../routes/authRoutes");
const productRoutes = require("../routes/productRoutes");
const orderRoutes = require("../routes/orderRoutes");
const contactRoutes = require("../routes/contactRoutes");

const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopNest API is running successfully 🚀",
  });
});

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "ShopNest API is running",
    timestamp: new Date().toISOString(),
  });
});

router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/contact", contactRoutes);

module.exports = router;
