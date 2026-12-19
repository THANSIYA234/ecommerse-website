const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || error.status || 500;
  let message = error.message || "Something went wrong";
  let details = error.details;

  // Mongoose schema validation failed -> 400 with per-field messages.
  if (error.name === "ValidationError" && error.errors) {
    statusCode = 400;
    message = "Validation failed";
    details = Object.values(error.errors).map((err) => ({
      field: err.path,
      message: err.message,
    }));
  }

  // Invalid ObjectId in a route parameter or body -> 400.
  else if (error.name === "CastError") {
    statusCode = 400;
    message =
      error.path === "_id" ? "Invalid id" : `Invalid value for ${error.path}`;
  }

  // Duplicate key (for example a registered email) -> 409.
  else if (error.code === 11000) {
    statusCode = 409;
    message = `Duplicate value for ${Object.keys(error.keyValue || {}).join(", ")}`;
    details = error.keyValue;
  }

  // Malformed JSON body rejected by express.json() -> 400.
  else if (error.type === "entity.parse.failed") {
    statusCode = 400;
    message = "Malformed JSON payload";
  }

  // Request body larger than the express.json() limit -> 413.
  else if (error.type === "entity.too.large") {
    statusCode = 413;
    message = "Request payload too large";
  }

  // CORS origin rejection -> 403 (not a server fault).
  else if (error.message && error.message.includes("is not allowed by CORS")) {
    statusCode = 403;
    message = error.message;
  }

  // A failed mongoose operation without an explicit code -> 400.
  else if (error.name === "MongooseError" && statusCode === 500) {
    statusCode = 400;
  }

  // Never leak internal failure text for 5xx responses.
  if (statusCode >= 500) {
    console.error(`[${req.method} ${req.originalUrl}]`, error);
    message = "Internal server error";
  }

  // If the response already started, hand the error back to Express so it
  // can close the connection instead of throwing "headers already sent".
  if (res.headersSent) {
    return next(error);
  }

  return res.status(statusCode).json({
    success: false,
    message,
    ...(details ? { details } : {}),
    ...(process.env.NODE_ENV !== "production" && statusCode >= 500
      ? { stack: error.stack }
      : {}),
  });
};

module.exports = errorHandler;
