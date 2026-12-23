// Creates the first admin account, and optionally a small sample catalog.
//   npm run seed              -> admin only
//   npm run seed -- --sample  -> admin plus sample categories, products and a page
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const config = require("./config");
const User = require("./models/user");
const loadSampleCatalog = require("./seed/sample");

async function createAdmin() {
  const email = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || "";
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error("Set ADMIN_EMAIL in backend/.env");
  if (password.length < 8 || Buffer.byteLength(password) > 72) {
    throw new Error("Set ADMIN_PASSWORD in backend/.env (8 to 72 characters)");
  }

  const existing = await User.findOne({ email });
  if (existing) {
    if (existing.role === "user") throw new Error(`${email} is already a shopper account, use another ADMIN_EMAIL`);
    console.log(`Admin ${email} already exists, left unchanged`);
    return existing;
  }
  const admin = await User.create({
    firstName: "Store",
    lastName: "Admin",
    email,
    hash_password: await bcrypt.hash(password, 10),
    username: crypto.randomBytes(8).toString("hex"),
    role: "super-admin",
  });
  console.log(`Created admin ${email}`);
  return admin;
}

async function run() {
  if (!config.mongoUri) throw new Error("MONGO_URI is not set (see backend/.env.example)");
  await mongoose.connect(config.mongoUri);
  const admin = await createAdmin();
  if (process.argv.includes("--sample")) await loadSampleCatalog(admin._id);
}

run()
  .then(() => mongoose.disconnect())
  .catch(async (error) => {
    console.error(error.message);
    await mongoose.disconnect();
    process.exit(1);
  });
