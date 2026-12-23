const Category = require("../../models/category");
const Product = require("../../models/product");
const Order = require("../../models/order");
const { createCategories } = require("../category");

exports.initialData = async (req, res) => {
  const categories = await Category.find({});
  const products = await Product.find({})
    .select("_id name price quantity slug description productPictures category")
    .populate({ path: "category", select: "_id name" });
  const orders = await Order.find({}).sort({ createdAt: -1 }).populate("items.productId", "name");
  res.status(200).json({
    categories: createCategories(categories),
    products,
    orders,
  });
};
