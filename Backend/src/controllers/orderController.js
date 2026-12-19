const Order = require("../models/Order");
const Product = require("../models/Product");
const ApiError = require("../utils/ApiError");

const createOrder = async (req, res, next) => {
  const { items } = req.body;

  if (!Array.isArray(items) || items.length === 0) {
    throw ApiError.badRequest("An order must contain at least one item");
  }

  const resolvedItems = [];

  for (const item of items) {
    const quantity = Number(item.quantity);
    const name = String(item.name ?? "").trim();
    let price = Number(item.price);

    if (!name) {
      throw ApiError.badRequest("Every item needs a name");
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      throw ApiError.badRequest(
        `Quantity for "${name}" must be a whole number of at least 1`,
      );
    }

    if (item.productId) {
      const product = await Product.findById(item.productId);

      if (!product) {
        throw ApiError.notFound(`Product not found: ${item.productId}`);
      }

      if (product.stock < quantity) {
        throw ApiError.badRequest(
          `Only ${product.stock} of "${product.name}" left in stock`,
        );
      }

      resolvedItems.push({
        name: product.name,
        quantity,
        price: product.price,
        product: product._id,
      });
    } else {
      if (Number.isNaN(price) || price < 0) {
        throw ApiError.badRequest(
          `Price for "${name}" must be a positive number`,
        );
      }

      resolvedItems.push({ name, quantity, price, product: null });
    }
  }

  const totalAmount = resolvedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const order = await Order.create({
    userId: req.user._id,
    items: resolvedItems,
    totalAmount,
    status: "pending",
  });

  // Decrement stock only when enough is left, so two concurrent orders
  // cannot oversell the same product.
  const stockUpdates = await Promise.all(
    resolvedItems
      .filter((item) => item.product)
      .map((item) =>
        Product.findOneAndUpdate(
          { _id: item.product, stock: { $gte: item.quantity } },
          { $inc: { stock: -item.quantity } },
          { returnDocument: "after" },
        ),
      ),
  );

  const outOfStock = stockUpdates.findIndex((product) => !product);
  if (outOfStock !== -1) {
    // Restore only the items that were actually decremented — the failed one
    // was never touched — so the stock count stays correct.
    const productItems = resolvedItems.filter((item) => item.product);
    await Promise.all(
      productItems
        .filter((_, index) => stockUpdates[index])
        .map((item) =>
          Product.updateOne(
            { _id: item.product },
            { $inc: { stock: item.quantity } },
          ),
        ),
    );
    await Order.deleteOne({ _id: order._id });

    throw ApiError.badRequest(
      `Not enough stock for "${productItems[outOfStock].name}"`,
    );
  }

  const populated = await order.populate({
    path: "userId",
    select: "name email",
  });

  res.status(201).json({
    success: true,
    message: "Order placed successfully",
    order: populated,
  });
};

// GET /api/orders/my (authenticated)
const getMyOrders = async (req, res, next) => {
  const orders = await Order.find({ userId: req.user._id })
    .populate({
      path: "userId",
      select: "name email",
    })
    .sort({ createdAt: -1 });
  res.json({
    success: true,
    count: orders.length,
    orders,
  });
};

//GET /api/orders (admin only)

const getAllOrders = async (req, res, next) => {
  const orders = await Order.find()
    .populate({ path: "userId", select: "name email" })
    .sort({ createdAt: -1 });

  res.json({
    success: true,
    count: orders.length,
    orders,
  });
}; //UPDATE STATUS ADMIN-ONLY
const updateOrderStatus = async (req, res, next) => {
  const { status } = req.body;
  if (!Order.ORDER_STATUSES.includes(status)) {
    throw ApiError.badRequest(
      `Status must be one of: ${Order.ORDER_STATUSES.join(", ")}`,
    );
  }
  const order = await Order.findById(req.params.id);
  if (!order) {
    throw ApiError.notFound("order not found");
  }
  order.status = status;
  await order.save();

  const populated = await order.populate({
    path: "userId",
    select: "name email",
  });

  res.json({
    success: true,
    message: "Order status updated successfully",
    order: populated,
  });
};

module.exports = { createOrder, getMyOrders, getAllOrders, updateOrderStatus };
