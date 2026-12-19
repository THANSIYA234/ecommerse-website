const express = require("express");
const { protect, adminOnly } = require("../middlewares/auth");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/orderController");
const router = express.Router();

// POST /api/orders (authenticated)
router.post("/", protect, createOrder);

// GET /api/orders/my (authenticated) — the caller's own orders, populated
router.get("/my", protect, getMyOrders);

// GET /api/orders (admin only) — every order, newest first
router.get("/", protect, adminOnly, getAllOrders);

// PUT /api/orders/:id/status (admin only)
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;
