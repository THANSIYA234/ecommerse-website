const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  try {
    // Get authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      const err = new Error("No token provided. Authorization denied.");
      err.statusCode = 401;
      return next(err);
    }

    // Extract token
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    // Find user
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      const err = new Error("User does not exist");
      err.statusCode = 401;
      return next(err);
    }

    req.user = user;

    next();
  } catch (err) {
    if (err.name === "JsonWebTokenError") {
      err.message = "Invalid token";
      err.statusCode = 401;
    } else if (err.name === "TokenExpiredError") {
      err.message = "Token has expired. Please log in again.";
      err.statusCode = 401;
    }

    next(err);
  }
};

// Admin authorization
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }

  const err = new Error("Access denied. Admin only.");
  err.statusCode = 403;
  return next(err);
};

// Role-based authorization
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      const err = new Error("You are not authorized to access this resource");
      err.statusCode = 403;
      return next(err);
    }

    next();
  };
};

module.exports = { protect, adminOnly, authorize };
