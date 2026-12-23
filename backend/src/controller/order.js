const crypto = require("crypto");
const Order = require("../models/order");
const Cart = require("../models/cart");
const Address = require("../models/address");
const Product = require("../models/product");
const { badRequest, id, number, HttpError } = require("../common-middleware/validate");

exports.addOrder = async (req, res) => {
  const addressId = id(req.body?.addressId, "address id");
  const items = req.body?.items;
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) throw badRequest("Your cart is empty");

  const requested = new Map();
  for (const item of items) {
    const productId = id(item?.productId, "product id");
    requested.set(productId, number(item?.purchasedQty, "quantity", { min: 1, max: 1000000, integer: true }));
  }

  const owned = await Address.exists({ user: req.user._id, "address._id": addressId });
  if (!owned) throw badRequest("Choose one of your saved addresses");

  // Prices and totals come from the database. Anything like that sent by the client is ignored.
  const reserved = [];
  const release = () =>
    Promise.all(reserved.map((r) => Product.updateOne({ _id: r.productId }, { $inc: { quantity: r.purchasedQty } })));

  let order;
  try {
    for (const [productId, purchasedQty] of requested) {
      const product = await Product.findOneAndUpdate(
        { _id: productId, quantity: { $gte: purchasedQty } },
        { $inc: { quantity: -purchasedQty } }
      );
      if (!product) throw badRequest("A product in your cart is out of stock");
      reserved.push({ productId, purchasedQty, payablePrice: product.price });
    }

    order = await Order.create({
      orderId: `ek-${crypto.randomBytes(8).toString("hex")}`,
      user: req.user._id,
      addressId,
      totalAmount: reserved.reduce((sum, item) => sum + item.payablePrice * item.purchasedQty, 0),
      items: reserved,
      paymentStatus: "pending",
      paymentType: "cod", // only cash on delivery is supported
      orderStatus: [
        { type: "ordered", date: new Date(), isCompleted: true },
        { type: "packed", isCompleted: false },
        { type: "shipped", isCompleted: false },
        { type: "delivered", isCompleted: false },
      ],
    });
  } catch (error) {
    await release();
    throw error;
  }

  await Cart.deleteOne({ user: req.user._id });
  res.status(201).json({ order });
};

exports.getOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id })
    .select("_id paymentStatus paymentType orderStatus items")
    .sort({ createdAt: -1 })
    .populate("items.productId", "_id name productPictures");
  res.status(200).json({ orders });
};

exports.getOrder = async (req, res) => {
  // the user filter stops anyone reading another customer's order
  const order = await Order.findOne({ _id: id(req.body?.orderId, "order id"), user: req.user._id })
    .populate("items.productId", "_id name productPictures")
    .lean();
  if (!order) throw new HttpError(404, "Order not found");

  const userAddress = await Address.findOne({ user: req.user._id });
  order.address = userAddress?.address.find((adr) => adr._id.toString() === order.addressId.toString()) || null;
  res.status(200).json({ order });
};
