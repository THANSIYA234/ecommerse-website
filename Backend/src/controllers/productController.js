const Product = require("../models/Product");
const ApiError = require("../utils/ApiError");

const getAllProducts = async (req, res, next) => {
  try {
    const { category, maxPrice, search, sort } = req.query;
    const filter = {};

    if (category && category !== "all") {
      filter.category = category.toLowerCase();
    }

    if (maxPrice !== undefined && maxPrice !== "") {
      const parsed = Number(maxPrice);
      if (Number.isNaN(parsed) || parsed < 0) {
        throw ApiError.badRequest("maxPrice must be a positive number");
      }
      filter.price = { $lte: parsed };
    }

    if (search) {
      const term = search.trim();
      const safeTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: safeTerm, $options: "i" } },
        { description: { $regex: safeTerm, $options: "i" } },
      ];
    }

    const sorts = {
      "price-asc": { price: 1 },
      "price-desc": { price: -1 },
      rating: { rating: -1 },
      name: { name: 1 },
      newest: { createdAt: -1 },
      featured: { position: 1 },
    };

    const products = await Product.find(filter).sort(
      sorts[sort] || { position: 1 },
    );

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      throw ApiError.notFound("No product found");
    }
    res.status(200).json({
      success: true,
      product,
    });
  } catch (err) {
    next(err);
  }
};

//admin only create product

const createProduct = async (req, res, next) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "product created successfully",
      product,
    });
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      throw ApiError.notFound("No products found");
    }
    const fields = [
      "name",
      "description",
      "price",
      "compareAtPrice",
      "category",
      "image",
      "rating",
      "reviewCount",
      "badge",
      "stock",
      "features",
      "position",
    ];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        product[field] = req.body[field];
      }
    }
    await product.save();
    res.status(200).json({
      success: true,
      message: "product updated successfully",
      product,
    });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    throw ApiError.notFound("No products found");
  }
  await product.deleteOne();

  res
    .status(200)
    .json({ success: true, message: "product deleted successfully", product });
};
module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
