const Cart = require("../models/cart");
const Product = require("../models/product");
const { badRequest, id, number } = require("../common-middleware/validate");

exports.addItemToCart = async (req, res) => {
  const items = req.body?.cartItems;
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) throw badRequest("cartItems required");

  const requested = items.map((item) => ({
    product: id(item?.product, "product id"),
    quantity: number(item?.quantity, "quantity", { min: 1, max: 1000000, integer: true }),
  }));

  const cart = (await Cart.findOne({ user: req.user._id })) || new Cart({ user: req.user._id, cartItems: [] });

  for (const { product, quantity } of requested) {
    const found = await Product.findById(product).select("quantity");
    // skip products that were removed or are out of stock, and never exceed the stock
    if (!found || found.quantity < 1) continue;
    const allowed = Math.min(quantity, found.quantity);
    const existing = cart.cartItems.find((c) => String(c.product) === product);
    if (existing) existing.quantity = allowed;
    else cart.cartItems.push({ product, quantity: allowed });
  }

  await cart.save();
  res.status(201).json({ cart });
};

exports.getCartItems = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate(
    "cartItems.product",
    "_id name price productPictures"
  );
  const cartItems = {};
  for (const item of cart?.cartItems ?? []) {
    if (!item.product) continue; // the product has been deleted since
    const key = item.product._id.toString();
    cartItems[key] = {
      _id: key,
      name: item.product.name,
      img: item.product.productPictures[0]?.img,
      price: item.product.price,
      qty: item.quantity,
    };
  }
  res.status(200).json({ cartItems });
};

// new update remove cart items
exports.removeCartItems = async (req, res) => {
  const productId = id(req.body?.payload?.productId, "product id");
  const result = await Cart.updateOne({ user: req.user._id }, { $pull: { cartItems: { product: productId } } });
  res.status(202).json({ result });
};
