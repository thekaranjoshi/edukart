const Page = require("../../models/page");
const Category = require("../../models/category");
const { badRequest, id, text, HttpError } = require("../../common-middleware/validate");
const { storeImages } = require("../../common-middleware/upload");

exports.createPage = async (req, res) => {
  const category = id(req.body?.category, "category");
  const page = {
    title: text(req.body.title, "Title", { max: 100 }),
    description: text(req.body.description, "Description", { max: 500 }),
    category,
    createdBy: req.user._id,
  };
  if (!(await Category.exists({ _id: category }))) throw badRequest("Category not found");

  const banners = req.files?.banners ?? [];
  const products = req.files?.products ?? [];
  // check every file before writing any of them
  const urls = await storeImages([...banners, ...products]);
  const toEntries = (list) => list.map((img) => ({ img, navigateTo: "" }));
  if (banners.length) page.banners = toEntries(urls.slice(0, banners.length));
  if (products.length) page.products = toEntries(urls.slice(banners.length));

  const saved = await Page.findOneAndUpdate({ category }, page, {
    upsert: true,
    returnDocument: "after",
    runValidators: true,
  });
  res.status(201).json({ page: saved });
};

exports.getPage = async (req, res) => {
  const { category, type } = req.params;
  if (type !== "page") throw new HttpError(404, "Page not found");
  const page = await Page.findOne({ category: id(category, "category") }).select("-createdBy");
  if (!page) throw new HttpError(404, "Page not found");
  res.status(200).json({ page });
};
