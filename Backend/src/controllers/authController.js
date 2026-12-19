const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

// Issues the signed JWT used by the `protect` middleware.
const signToken = (user) =>
  jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET_KEY,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" },
  );

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      throw ApiError.badRequest("Name, email and password are required");
    }

    if (!EMAIL_PATTERN.test(email)) {
      throw ApiError.badRequest("Please provide a valid email address");
    }

    if (String(password).length < 6) {
      throw ApiError.badRequest("Password must be at least 6 characters");
    }

    const normalizedEmail = email.toLowerCase();

    const existing = await User.findOne({ email: normalizedEmail });

    if (existing) {
      throw ApiError.conflict("Email already exists");
    }

    const hashed = await bcrypt.hash(password, 10);

    // `role` is intentionally not taken from the request body — it always
    // falls back to the schema default so nobody can self-assign admin.
    const user = await User.create({ name, email: normalizedEmail, password: hashed });

    const token = signToken(user);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw ApiError.badRequest("Email and password are required");
    }

    const user = await User.findOne({
      email: String(email).toLowerCase(),
    }).select("+password");

    // Same message for an unknown email and a wrong password so the
    // response never reveals which accounts exist.
    if (!user) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const matches = await bcrypt.compare(password, user.password);
    if (!matches) {
      throw ApiError.unauthorized("Invalid email or password");
    }

    const token = signToken(user);

    res.json({
      success: true,
      message: "Logged in successfully",
      token,
      data: { id: user._id, name: user.name, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

const getMe = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: req.user,
    });
  } catch (err) {
    next(err);
  }
};
module.exports = { register, login, getMe };
