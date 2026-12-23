const Order = require("../../models/order");
const { badRequest, id, HttpError } = require("../../common-middleware/validate");

const STEPS = ["ordered", "packed", "shipped", "delivered"];

exports.updateOrder = async (req, res) => {
  const orderId = id(req.body?.orderId, "order id");
  const type = req.body.type;
  if (!STEPS.includes(type)) throw badRequest("Choose a status");

  const order = await Order.updateOne(
    { _id: orderId, "orderStatus.type": type },
    { $set: { "orderStatus.$.isCompleted": true, "orderStatus.$.date": new Date() } }
  );
  if (!order.matchedCount) throw new HttpError(404, "Order not found");
  res.status(201).json({ order });
};

exports.getCustomerOrders = async (req, res) => {
  const orders = await Order.find({}).sort({ createdAt: -1 }).populate("items.productId", "name");
  res.status(200).json({ orders });
};
