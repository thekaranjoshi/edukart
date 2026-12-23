const crypto = require("crypto");
const slugify = require("slugify");
const Product = require("../models/product");
const Category = require("../models/category");
const { badRequest, id, text, number, HttpError } = require("../common-middleware/validate");
const { storeImages } = require("../common-middleware/upload");

// internal fields that shoppers do not need
const PUBLIC_FIELDS = "-createdBy -reviews";

exports.createProduct = async (req, res) => {
  const name = text(req.body?.name, "Name", { max: 100 });
  const fields = {
    name,
    slug: `${slugify(name, { lower: true, strict: true }) || "product"}-${crypto.randomBytes(3).toString("hex")}`,
    price: number(req.body.price, "price"),
    quantity: number(req.body.quantity, "quantity", { integer: true }),
    description: text(req.body.description, "Description", { max: 2000 }),
    category: id(req.body.category, "category"),
    createdBy: req.user._id,
  };
  if (!(await Category.exists({ _id: fields.category }))) throw badRequest("Category not found");

  const urls = await storeImages(req.files);
  const product = await Product.create({ ...fields, productPictures: urls.map((img) => ({ img })) });
  res.status(201).json({ product });
};

exports.getProductsBySlug = async (req, res) => {
  const category = await Category.findOne({ slug: String(req.params.slug) }).select("_id type");
  if (!category) throw new HttpError(404, "Category not found");

  const products = await Product.find({ category: category._id }).select(PUBLIC_FIELDS);
  if (category.type !== "store") return res.status(200).json({ products });

  const between = (min, max) => products.filter((p) => p.price > min && p.price <= max);
  res.status(200).json({
    products,
    priceRange: {
      under5k: 5000,
      under10k: 10000,
      under15k: 15000,
      under20k: 20000,
      under30k: 30000,
      above30k: 30000,
    },
    productsByPrice: {
      under5k: between(-1, 5000),
      under10k: between(5000, 10000),
      under15k: between(10000, 15000),
      under20k: between(15000, 20000),
      under30k: between(20000, 30000),
      above30k: between(30000, Infinity),
    },
  });
};

const SEARCH_LIMIT = 40;

// products whose name, category, or parent category contains the text
exports.searchProducts = async (req, res) => {
  const query = text(req.query.q, "Search text", { max: 60, required: false }).replace(/\p{Cc}/gu, "").trim();
  if (!query) return res.status(200).json({ products: [], more: false });

  // the text is matched literally, never as a regular expression written by the caller
  const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
  const categories = await Category.find({}).select("_id name parentId");
  const matched = new Set(categories.filter((c) => pattern.test(c.name)).map((c) => String(c._id)));
  for (let size = -1; size !== matched.size; ) {
    size = matched.size;
    categories.forEach((c) => matched.has(c.parentId) && matched.add(String(c._id)));
  }

  const products = await Product.find({ $or: [{ name: pattern }, { category: { $in: [...matched] } }] })
    .select("_id name slug price productPictures")
    .sort({ name: 1, _id: 1 })
    .limit(SEARCH_LIMIT + 1);
  res.status(200).json({ products: products.slice(0, SEARCH_LIMIT), more: products.length > SEARCH_LIMIT });
};

exports.getProductDetailsById = async (req, res) => {
  const product = await Product.findById(id(req.params.productId, "product id")).select(PUBLIC_FIELDS);
  if (!product) throw new HttpError(404, "Product not found");
  res.status(200).json({ product });
};

// new update
exports.deleteProductById = async (req, res) => {
  const productId = id(req.body?.payload?.productId, "product id");
  const result = await Product.deleteOne({ _id: productId });
  res.status(202).json({ result });
};

exports.getProducts = async (req, res) => {
  const products = await Product.find({})
    .select("_id name price quantity slug description productPictures category")
    .populate({ path: "category", select: "_id name" });

  res.status(200).json({ products });
};
