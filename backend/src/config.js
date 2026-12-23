const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });

const port = Number(process.env.PORT) || 2000;

module.exports = {
  port,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  publicBaseUrl: (process.env.PUBLIC_BASE_URL || `http://localhost:${port}`).replace(/\/+$/, ""),
  clientOrigins: (process.env.CLIENT_ORIGINS || "http://localhost:3000,http://localhost:4000")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  authRateLimit: Number(process.env.AUTH_RATE_LIMIT) || 30,
  uploadDir: path.join(__dirname, "uploads"),
  assertValid() {
    if (!this.mongoUri) throw new Error("MONGO_URI is not set (see backend/.env.example)");
    if (!this.jwtSecret || this.jwtSecret.length < 32) {
      throw new Error("JWT_SECRET must be set to at least 32 characters (see backend/.env.example)");
    }
  },
};
