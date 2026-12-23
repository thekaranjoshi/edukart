const crypto = require("crypto");
const slugify = require("slugify");
const Category = require("../models/category");
const { badRequest, id, text, HttpError } = require("../common-middleware/validate");
const { storeImages } = require("../common-middleware/upload");

const TYPES = ["", "store", "product", "page"];

function createCategories(categories, parentId = null) {
  const children =
    parentId == null
      ? categories.filter((cat) => !cat.parentId)
      : categories.filter((cat) => cat.parentId == parentId);

  return children.map((cate) => ({
    _id: cate._id,
    name: cate.name,
    slug: cate.slug,
    categoryImage: cate.categoryImage,
    parentId: cate.parentId,
    type: cate.type,
    children: createCategories(categories, cate._id),
  }));
}
exports.createCategories = createCategories;

const makeSlug = (name) =>
  `${slugify(name, { lower: true, strict: true }) || "category"}-${crypto.randomBytes(3).toString("hex")}`;

// a parent must exist and must not be the category itself or one of its children
async function checkParent(parentId, categoryId) {
  id(parentId, "parent category");
  let current = parentId;
  const seen = new Set();
  while (current && !seen.has(current)) {
    if (current === categoryId) throw badRequest("A category cannot be placed inside itself");
    seen.add(current);
    const parent = await Category.findById(current).select("parentId");
    if (!parent) throw badRequest("Parent category not found");
    current = parent.parentId;
  }
}

exports.addCategory = async (req, res) => {
  const name = text(req.body?.name, "Category name", { max: 60 });
  const categoryObj = { name, slug: makeSlug(name), createdBy: req.user._id };

  if (req.body.parentId) {
    await checkParent(req.body.parentId);
    categoryObj.parentId = req.body.parentId;
  }
  if (req.file) {
    [categoryObj.categoryImage] = await storeImages([req.file]);
  }

  const category = await Category.create(categoryObj);
  res.status(201).json({ category });
};

exports.getCategories = async (req, res) => {
  const categories = await Category.find({});
  res.status(200).json({ categoryList: createCategories(categories) });
};

exports.updateCategories = async (req, res) => {
  const list = (value) => (Array.isArray(value) ? value : [value]);
  const ids = list(req.body?._id);
  const names = list(req.body?.name);
  const parentIds = list(req.body?.parentId);
  const types = list(req.body?.type);
  if (ids.length > 100) throw badRequest("Too many categories");

  const updatedCategories = [];
  for (let i = 0; i < ids.length; i++) {
    const categoryId = id(ids[i], "category id");
    const type = types[i] || "";
    if (!TYPES.includes(type)) throw badRequest("Invalid category type");

    const update = { name: text(names[i], "Category name", { max: 60 }), type };
    if (parentIds[i]) {
      await checkParent(parentIds[i], categoryId);
      update.parentId = parentIds[i];
    }
    const updated = await Category.findOneAndUpdate({ _id: categoryId }, update, { returnDocument: "after" });
    if (!updated) throw new HttpError(404, "Category not found");
    updatedCategories.push(updated);
  }
  res.status(201).json({ updateCategories: updatedCategories });
};

exports.deleteCategories = async (req, res) => {
  const ids = req.body?.payload?.ids;
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > 100) throw badRequest("Nothing selected");
  const categoryIds = ids.map((item) => id(item?._id, "category id"));
  await Category.deleteMany({ _id: { $in: categoryIds } });
  res.status(201).json({ message: "Categories removed" });
};
