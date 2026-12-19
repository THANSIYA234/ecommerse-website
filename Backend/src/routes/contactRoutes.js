const express = require("express");
const {
  submitContactMessage,
  listContactMessages,
} = require("../controllers/contactController");
const { protect, adminOnly } = require("../middlewares/auth");
const router = express.Router();

router.post("/", submitContactMessage);
router.get("/", protect, adminOnly, listContactMessages);

module.exports = router;
