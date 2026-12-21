require("dotenv").config();

const express = require("express");
const cors = require("cors");

const routes = require("./routes/index");
const { connectDB } = require("./config/db");

const logger = require("./middlewares/logger");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

// Browsers send an origin without a trailing slash, so both the configured
// values and the incoming origin are normalised before they are compared.
const normalizeOrigin = (origin) =>
  origin.trim().replace(/\/+$/, "").toLowerCase();

const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  ...[process.env.CLIENT_URL, process.env.CLIENT_ORIGINS]
    .filter(Boolean)
    .flatMap((value) => value.split(","))
    .map(normalizeOrigin)
    .filter(Boolean),
];

// CORS configuration
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(normalizeOrigin(origin))) {
        return callback(null, true);
      }

      const error = new Error(`Origin ${origin} is not allowed by CORS`);
      error.statusCode = 403;
      return callback(error);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// Global middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger
app.use(logger);

router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "ShopNest API is running successfully ",
  });
});

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "ShopNest API is running",
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/api", routes);

// 404 handler
app.use(notFound);

// Global error handler
app.use(errorHandler);

// Start server
const startServer = async () => {
  try {
    if (!process.env.JWT_SECRET_KEY) {
      throw new Error(
        "JWT_SECRET_KEY is missing. Add it to your .env file before starting.",
      );
    }

    await connectDB();

    app.listen(PORT, () => {
      console.log(`ShopNest API listening on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();

module.exports = app;
