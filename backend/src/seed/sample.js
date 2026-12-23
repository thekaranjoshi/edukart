// Loads the invented catalog from /shared (only into an empty store).
const fs = require("fs/promises");
const path = require("path");
const slugify = require("slugify");
const config = require("../config");
const Category = require("../models/category");
const Product = require("../models/product");
const Page = require("../models/page");

const sharedDir = path.join(__dirname, "..", "..", "..", "shared");

module.exports = async function loadSampleCatalog(adminId) {
  if (await Category.exists({})) {
    console.log("The store already has categories, sample data skipped");
    return;
  }
  const catalog = require(path.join(sharedDir, "catalog.json"));
  await fs.mkdir(config.uploadDir, { recursive: true });

  const image = async (name) => {
    const file = `sample-${name}.svg`;
    await fs.copyFile(path.join(sharedDir, "images", `${name}.svg`), path.join(config.uploadDir, file));
    return `${config.publicBaseUrl}/public/${file}`;
  };
  const slug = (value) => slugify(value, { lower: true, strict: true });

  const ids = {};
  for (const category of catalog.categories) {
    const created = await Category.create({
      name: category.name,
      slug: slug(category.name),
      type: category.type,
      parentId: category.parent ? String(ids[category.parent]) : undefined,
      categoryImage: category.image ? await image(category.image) : undefined,
      createdBy: adminId,
    });
    ids[category.key] = created._id;
  }

  for (const product of catalog.products) {
    const pictures = [];
    for (const name of product.images) pictures.push({ img: await image(name) });
    await Product.create({
      name: product.name,
      slug: slug(product.name),
      price: product.price,
      quantity: product.quantity,
      description: product.description,
      productPictures: pictures,
      category: ids[product.category],
      createdBy: adminId,
    });
  }

  const { page } = catalog;
  const entries = async (names) => Promise.all(names.map(async (name) => ({ img: await image(name), navigateTo: "" })));
  await Page.create({
    title: page.title,
    description: page.description,
    category: ids[page.category],
    banners: await entries(page.banners),
    products: await entries(page.tiles),
    createdBy: adminId,
  });
  console.log(`Loaded ${catalog.categories.length} categories and ${catalog.products.length} sample products`);
};
