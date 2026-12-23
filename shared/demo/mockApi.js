// Demo mode: an in-browser stand-in for the REST API, used as an axios adapter.
// All data lives in this browser's localStorage. It follows the same rules as
// backend/src, but it is a demo and not a security boundary.
import catalog from "../catalog.json";
import { DEMO_ACCOUNTS, DEMO_DB_KEY } from "./accounts.js";

const files = import.meta.glob("../images/*.svg", { eager: true, query: "?url", import: "default" });

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
const fail = (message, status = 400) => {
  throw new HttpError(status, message);
};

const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => b.toString(16).padStart(2, "0")).join("");
const slugify = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "item";
const now = () => new Date().toISOString();

async function hash(password) {
  const input = `edukart-demo:${password}`;
  if (!globalThis.crypto?.subtle) return `plain:${btoa(unescape(encodeURIComponent(input)))}`;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(input));
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

// ---------- storage ----------

async function seed() {
  const db = { users: [], categories: [], products: [], pages: [], carts: {}, addresses: {}, orders: [] };
  const addUser = async (firstName, lastName, account, role) => {
    const user = { _id: newId(), firstName, lastName, email: account.email, role, password: await hash(account.password) };
    db.users.push(user);
    return user;
  };
  const shopper = await addUser("Demo", "Student", DEMO_ACCOUNTS.shopper, "user");
  await addUser("Demo", "Admin", DEMO_ACCOUNTS.admin, "super-admin");

  const ids = {};
  for (const c of catalog.categories) {
    ids[c.key] = newId();
    db.categories.push({
      _id: ids[c.key],
      name: c.name,
      slug: slugify(c.name),
      type: c.type,
      parentId: c.parent ? ids[c.parent] : undefined,
      categoryImage: c.image ? `img:${c.image}` : undefined,
    });
  }
  for (const p of catalog.products) {
    db.products.push({
      _id: newId(),
      name: p.name,
      slug: slugify(p.name),
      price: p.price,
      quantity: p.quantity,
      description: p.description,
      productPictures: p.images.map((name) => ({ _id: newId(), img: `img:${name}` })),
      category: ids[p.category],
    });
  }
  const entries = (names) => names.map((name) => ({ img: `img:${name}`, navigateTo: "" }));
  db.pages.push({
    _id: newId(),
    title: catalog.page.title,
    description: catalog.page.description,
    category: ids[catalog.page.category],
    banners: entries(catalog.page.banners),
    products: entries(catalog.page.tiles),
  });

  // one invented order so the order screens are not empty
  const addressId = newId();
  db.addresses[shopper._id] = [
    {
      _id: addressId,
      name: "Demo Student",
      mobileNumber: "9000000000",
      pinCode: "380000",
      locality: "Sample Locality",
      address: "12 Example Street",
      cityDistrictTown: "Sample City",
      state: "Gujarat",
      addressType: "home",
    },
  ];
  const first = db.products.find((p) => p.name === "Campus Backpack") || db.products[0];
  db.orders.push(makeOrder(shopper._id, addressId, [{ productId: first._id, purchasedQty: 1, payablePrice: first.price }]));
  return db;
}

function makeOrder(user, addressId, items) {
  return {
    _id: newId(),
    orderId: `ek-${newId().slice(0, 16)}`,
    user,
    addressId,
    totalAmount: items.reduce((sum, i) => sum + i.payablePrice * i.purchasedQty, 0),
    items,
    paymentStatus: "pending",
    paymentType: "cod",
    orderStatus: [
      { type: "ordered", date: now(), isCompleted: true },
      { type: "packed", isCompleted: false },
      { type: "shipped", isCompleted: false },
      { type: "delivered", isCompleted: false },
    ],
    createdAt: now(),
  };
}

function save(db) {
  try {
    localStorage.setItem(DEMO_DB_KEY, JSON.stringify(db));
  } catch {
    fail("Demo storage is full. Use 'Reset demo data' to start again.");
  }
}

async function load() {
  try {
    const db = JSON.parse(localStorage.getItem(DEMO_DB_KEY));
    if (db?.users && db?.products) return db;
  } catch {
    // unreadable data is replaced below
  }
  const db = await seed();
  save(db);
  return db;
}

// ---------- helpers ----------

const resolveImages = (value) => {
  if (typeof value === "string") {
    return value.startsWith("img:") ? files[`../images/${value.slice(4)}.svg`] : value;
  }
  if (Array.isArray(value)) return value.map(resolveImages);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolveImages(v)]));
  }
  return value;
};

const text = (value, label, { max = 200, required = true } = {}) => {
  const result = typeof value === "string" ? value.trim() : "";
  if (required && !result) fail(`${label} is required`);
  if (result.length > max) fail(`${label} is too long`);
  return result;
};
const number = (value, label, { min = 0, integer = false } = {}) => {
  const n = Number(value);
  if (value === "" || !Number.isFinite(n) || n < min || (integer && !Number.isInteger(n))) fail(`Invalid ${label}`);
  return n;
};

// uploads are checked, shrunk and kept inside localStorage
async function readImage(file) {
  if (!["image/jpeg", "image/png", "image/gif", "image/webp"].includes(file.type)) {
    fail("Only JPEG, PNG, GIF or WebP images are allowed");
  }
  if (file.size > 2 * 1024 * 1024) fail("Each image must be 2 MB or smaller");
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    fail("Only JPEG, PNG, GIF or WebP images are allowed");
  }
  const scale = Math.min(1, 500 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/webp", 0.8);
}
const readImages = async (list) => {
  const result = [];
  for (const file of list) if (file && typeof file !== "string") result.push(await readImage(file));
  return result;
};

const publicUser = ({ password, ...user }) => ({ ...user, fullName: `${user.firstName} ${user.lastName}` });
const issueToken = (user) => `demo.${btoa(JSON.stringify({ _id: user._id }))}`;

function currentUser(db, token, roles) {
  let id;
  try {
    id = JSON.parse(atob(token.replace(/^demo\./, "")))._id;
  } catch {
    fail("Authorization required", 401);
  }
  const user = db.users.find((u) => u._id === id);
  if (!user) fail("Session expired, please sign in again", 401);
  if (!roles.includes(user.role)) fail("Access denied", 403);
  return user;
}

const tree = (categories, parentId) =>
  categories
    .filter((c) => (parentId ? c.parentId === parentId : !c.parentId))
    .map((c) => ({ ...c, children: tree(categories, c._id) }));

const withCategory = (db, product) => {
  const category = db.categories.find((c) => c._id === product.category);
  return { ...product, category: category ? { _id: category._id, name: category.name } : null };
};

const withProducts = (db, order) => ({
  ...order,
  items: order.items.map((item) => {
    const p = db.products.find((x) => x._id === item.productId);
    return {
      ...item,
      productId: p
        ? { _id: p._id, name: p.name, productPictures: p.productPictures }
        : { _id: item.productId, name: "Removed product", productPictures: [] },
    };
  }),
});
const newestFirst = (orders) => [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));

const cartView = (db, userId) => {
  const cartItems = {};
  for (const { product, quantity } of db.carts[userId] || []) {
    const p = db.products.find((x) => x._id === product);
    if (p) cartItems[p._id] = { _id: p._id, name: p.name, img: p.productPictures[0]?.img, price: p.price, qty: quantity };
  }
  return cartItems;
};

const ADMIN = ["admin", "super-admin"];
const SHOPPER = ["user"];

async function signIn(db, body, roles) {
  const email = String(body.email || "").trim().toLowerCase();
  const user = db.users.find((u) => u.email === email);
  if (!user || user.password !== (await hash(String(body.password || ""))) || !roles.includes(user.role)) {
    fail("Invalid email or password");
  }
  return [200, { token: issueToken(user), user: publicUser(user) }];
}

// ---------- routes ----------

async function handle(db, method, path, body, token, query) {
  let match;
  const route = (m, pattern) => method === m && (match = path.match(pattern));
  const auth = (roles) => currentUser(db, token, roles);

  if (route("post", /^signup$/i)) {
    const firstName = text(body.firstName, "firstName", { max: 100 });
    const lastName = text(body.lastName, "lastName", { max: 100 });
    const email = text(body.email, "Email", { max: 100 }).toLowerCase();
    if (!/^\S+@\S+\.\S+$/.test(email)) fail("Valid Email is required");
    if (String(body.password || "").length < 6) fail("Password must be 6 to 72 characters long");
    if (db.users.some((u) => u.email === email)) fail("User already registered");
    db.users.push({ _id: newId(), firstName, lastName, email, role: "user", password: await hash(body.password) });
    return [201, { message: "User Created Succesfully..!" }];
  }
  if (route("post", /^signin$/i)) return signIn(db, body, SHOPPER);
  if (route("post", /^admin\/signin$/i)) return signIn(db, body, ADMIN);
  if (route("post", /^admin\/signout$/i)) return [200, { message: "Signout successfully...!" }];

  if (route("get", /^category\/getcategory$/i)) return [200, { categoryList: tree(db.categories) }];

  if (route("get", /^search$/i)) {
    const wanted = text(query.q, "Search text", { max: 60, required: false }).replace(/\p{Cc}/gu, "").trim().toLowerCase();
    if (!wanted) return [200, { products: [], more: false }];
    const matches = (value) => value.toLowerCase().includes(wanted);
    const matched = new Set(db.categories.filter((c) => matches(c.name)).map((c) => c._id));
    for (let size = -1; size !== matched.size; ) {
      size = matched.size;
      db.categories.forEach((c) => matched.has(c.parentId) && matched.add(c._id));
    }
    const products = db.products
      .filter((p) => matches(p.name) || matched.has(p.category))
      .sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
    return [200, { products: products.slice(0, 40), more: products.length > 40 }];
  }
  if (route("get", /^products\/([^/]+)$/i)) {
    const category = db.categories.find((c) => c.slug === match[1]);
    if (!category) fail("Category not found", 404);
    const products = db.products.filter((p) => p.category === category._id);
    if (category.type !== "store") return [200, { products }];
    const between = (min, max) => products.filter((p) => p.price > min && p.price <= max);
    return [
      200,
      {
        products,
        priceRange: { under5k: 5000, under10k: 10000, under15k: 15000, under20k: 20000, under30k: 30000, above30k: 30000 },
        productsByPrice: {
          under5k: between(-1, 5000),
          under10k: between(5000, 10000),
          under15k: between(10000, 15000),
          under20k: between(15000, 20000),
          under30k: between(20000, 30000),
          above30k: between(30000, Infinity),
        },
      },
    ];
  }
  if (route("get", /^product\/([^/]+)$/i)) {
    const product = db.products.find((p) => p._id === match[1]);
    if (!product) fail("Product not found", 404);
    return [200, { product }];
  }
  if (route("get", /^page\/([^/]+)\/page$/i)) {
    const page = db.pages.find((p) => p.category === match[1]);
    if (!page) fail("Page not found", 404);
    return [200, { page }];
  }

  // shopper routes
  if (route("post", /^user\/getcartitems$/i)) return [200, { cartItems: cartView(db, auth(SHOPPER)._id) }];
  if (route("post", /^user\/cart\/addtocart$/i)) {
    const user = auth(SHOPPER);
    const cart = db.carts[user._id] || (db.carts[user._id] = []);
    for (const item of body.cartItems || []) {
      const quantity = number(item.quantity, "quantity", { min: 1, integer: true });
      const product = db.products.find((p) => p._id === item.product);
      if (!product || product.quantity < 1) continue;
      const allowed = Math.min(quantity, product.quantity);
      const existing = cart.find((c) => c.product === product._id);
      if (existing) existing.quantity = allowed;
      else cart.push({ product: product._id, quantity: allowed });
    }
    return [201, { cart }];
  }
  if (route("post", /^user\/cart\/removeitem$/i)) {
    const user = auth(SHOPPER);
    db.carts[user._id] = (db.carts[user._id] || []).filter((c) => c.product !== body.payload?.productId);
    return [202, { result: {} }];
  }
  if (route("post", /^user\/getaddress$/i)) {
    return [200, { userAddress: { address: db.addresses[auth(SHOPPER)._id] || [] } }];
  }
  if (route("post", /^user\/address\/create$/i)) {
    const user = auth(SHOPPER);
    const input = body.payload?.address || {};
    const address = {
      name: text(input.name, "Name", { max: 60 }),
      mobileNumber: text(input.mobileNumber, "Mobile number", { max: 10 }),
      pinCode: text(input.pinCode, "Pincode", { max: 6 }),
      locality: text(input.locality, "Locality", { max: 100 }),
      address: text(input.address, "Address"),
      cityDistrictTown: text(input.cityDistrictTown, "City", { max: 60 }),
      state: text(input.state, "State", { max: 60 }),
      landmark: text(input.landmark, "Landmark", { max: 100, required: false }),
      alternatePhone: text(input.alternatePhone, "Alternate phone", { max: 10, required: false }),
      addressType: input.addressType,
    };
    if (!/^\d{10}$/.test(address.mobileNumber)) fail("Mobile number must be 10 digits");
    if (!/^\d{6}$/.test(address.pinCode)) fail("Pincode must be 6 digits");
    if (!["home", "work"].includes(address.addressType)) fail("Choose an address type");
    const list = db.addresses[user._id] || (db.addresses[user._id] = []);
    if (input._id) {
      const index = list.findIndex((a) => a._id === input._id);
      if (index < 0) fail("Address not found", 404);
      list[index] = { ...address, _id: input._id };
    } else {
      list.push({ ...address, _id: newId() });
    }
    return [201, { address: { address: list } }];
  }
  if (route("post", /^addorder$/i)) {
    const user = auth(SHOPPER);
    if (!body.items?.length) fail("Your cart is empty");
    if (!(db.addresses[user._id] || []).some((a) => a._id === body.addressId)) fail("Choose one of your saved addresses");
    const items = body.items.map((item) => {
      const purchasedQty = number(item.purchasedQty, "quantity", { min: 1, integer: true });
      const product = db.products.find((p) => p._id === item.productId);
      if (!product || product.quantity < purchasedQty) fail("A product in your cart is out of stock");
      product.quantity -= purchasedQty;
      return { productId: product._id, purchasedQty, payablePrice: product.price };
    });
    const order = makeOrder(user._id, body.addressId, items);
    db.orders.push(order);
    delete db.carts[user._id];
    return [201, { order }];
  }
  if (route("get", /^getorders$/i)) {
    const user = auth(SHOPPER);
    return [200, { orders: newestFirst(db.orders.filter((o) => o.user === user._id)).map((o) => withProducts(db, o)) }];
  }
  if (route("post", /^getorder$/i)) {
    const user = auth(SHOPPER);
    const order = db.orders.find((o) => o._id === body.orderId && o.user === user._id);
    if (!order) fail("Order not found", 404);
    const address = (db.addresses[user._id] || []).find((a) => a._id === order.addressId) || null;
    return [200, { order: { ...withProducts(db, order), address } }];
  }

  // admin routes
  if (route("post", /^initialdata$/i)) {
    auth(ADMIN);
    return [
      200,
      {
        categories: tree(db.categories),
        products: db.products.map((p) => withCategory(db, p)),
        orders: newestFirst(db.orders).map((o) => withProducts(db, o)),
      },
    ];
  }
  if (route("post", /^product\/getproducts$/i)) {
    auth(ADMIN);
    return [200, { products: db.products.map((p) => withCategory(db, p)) }];
  }
  if (route("post", /^product\/create$/i)) {
    auth(ADMIN);
    const name = text(body.get("name"), "Name", { max: 100 });
    const fields = {
      price: number(body.get("price"), "price"),
      quantity: number(body.get("quantity"), "quantity", { integer: true }),
      description: text(body.get("description"), "Description", { max: 2000 }),
      category: body.get("category"),
    };
    if (!db.categories.some((c) => c._id === fields.category)) fail("Category not found");
    const images = await readImages(body.getAll("productPicture"));
    const product = {
      _id: newId(),
      name,
      slug: `${slugify(name)}-${newId().slice(0, 6)}`,
      ...fields,
      productPictures: images.map((img) => ({ _id: newId(), img })),
    };
    db.products.push(product);
    return [201, { product }];
  }
  if (route("delete", /^product\/deleteproductbyid$/i)) {
    auth(ADMIN);
    db.products = db.products.filter((p) => p._id !== body.payload?.productId);
    return [202, { result: {} }];
  }
  if (route("post", /^category\/create$/i)) {
    auth(ADMIN);
    const name = text(body.get("name"), "Category name", { max: 60 });
    const parentId = body.get("parentId") || undefined;
    if (parentId && !db.categories.some((c) => c._id === parentId)) fail("Parent category not found");
    const [categoryImage] = await readImages([body.get("categoryImage")]);
    const category = { _id: newId(), name, slug: `${slugify(name)}-${newId().slice(0, 6)}`, type: "", parentId, categoryImage };
    db.categories.push(category);
    return [201, { category }];
  }
  if (route("post", /^category\/update$/i)) {
    auth(ADMIN);
    const [ids, names, parents, types] = ["_id", "name", "parentId", "type"].map((key) => body.getAll(key));
    const updateCategories = ids.map((id, i) => {
      const category = db.categories.find((c) => c._id === id);
      if (!category) fail("Category not found", 404);
      category.name = text(names[i], "Category name", { max: 60 });
      category.type = ["store", "product", "page"].includes(types[i]) ? types[i] : "";
      if (parents[i]) {
        for (let current = parents[i], seen = new Set(); current && !seen.has(current); ) {
          if (current === id) fail("A category cannot be placed inside itself");
          seen.add(current);
          current = db.categories.find((c) => c._id === current)?.parentId;
        }
        category.parentId = parents[i];
      }
      return category;
    });
    return [201, { updateCategories }];
  }
  if (route("post", /^category\/delete$/i)) {
    auth(ADMIN);
    const ids = new Set((body.payload?.ids || []).map((item) => item._id));
    db.categories = db.categories.filter((c) => !ids.has(c._id));
    return [201, { message: "Categories removed" }];
  }
  if (route("post", /^page\/create$/i)) {
    auth(ADMIN);
    const title = text(body.get("title"), "Title", { max: 100 });
    const description = text(body.get("description"), "Description", { max: 500 });
    const category = body.get("category");
    if (!db.categories.some((c) => c._id === category)) fail("Category not found");
    const toEntries = async (key) => (await readImages(body.getAll(key))).map((img) => ({ img, navigateTo: "" }));
    const banners = await toEntries("banners");
    const products = await toEntries("products");
    let page = db.pages.find((p) => p.category === category);
    if (!page) db.pages.push((page = { _id: newId(), category, banners: [], products: [] }));
    Object.assign(page, { title, description });
    if (banners.length) page.banners = banners;
    if (products.length) page.products = products;
    return [201, { page }];
  }
  if (route("post", /^order\/getcustomerorders$/i)) {
    auth(ADMIN);
    return [200, { orders: newestFirst(db.orders).map((o) => withProducts(db, o)) }];
  }
  if (route("post", /^order\/update$/i)) {
    auth(ADMIN);
    const order = db.orders.find((o) => o._id === body.orderId);
    const step = order?.orderStatus.find((s) => s.type === body.type);
    if (!step) fail("Choose a status");
    Object.assign(step, { isCompleted: true, date: now() });
    return [201, { order }];
  }

  return fail("Not found", 404);
}

export default async function mockAdapter(config) {
  const method = (config.method || "get").toLowerCase();
  const path = (config.url || "").replace(/^\/+/, "").split("?")[0];
  const body = typeof config.data === "string" ? JSON.parse(config.data) : config.data || {};
  const token = String(config.headers?.Authorization || "").replace(/^Bearer /, "");

  let status, data;
  try {
    const db = await load();
    [status, data] = await handle(db, method, path, body, token, config.params || {});
    save(db);
  } catch (error) {
    if (!(error instanceof HttpError)) console.error(error);
    status = error.status || 500;
    const message = error.status ? error.message : "Something went wrong";
    data = { error: message, message };
  }

  const response = {
    data: resolveImages(JSON.parse(JSON.stringify(data))),
    status,
    statusText: String(status),
    headers: {},
    config,
    request: {},
  };
  if (status >= 400) {
    const error = new Error(response.data.error);
    Object.assign(error, { config, response, isAxiosError: true });
    throw error;
  }
  return response;
}
