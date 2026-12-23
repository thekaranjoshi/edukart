const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const multer = require("multer");
const config = require("./config");
const { HttpError } = require("./common-middleware/validate");

//routes
const authRoutes = require("./routes/auth");
const adminRoutes = require("./routes/admin/auth");
const categoryRoutes = require("./routes/category");
const productRoutes = require("./routes/product");
const cartRoutes = require("./routes/cart");
const initialDataRoutes = require("./routes/admin/initialData");
const pageRoutes = require("./routes/admin/page");
const addressRoutes = require("./routes/address");
const orderRoutes = require("./routes/order");
const adminOrderRoute = require("./routes/admin/order.routes");

module.exports = function createApp() {
  const app = express();

  // images are shown by the web apps, which run on a different port
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(cors({ origin: config.clientOrigins }));
  app.use(express.json({ limit: "100kb" }));
  app.use("/public", express.static(config.uploadDir, { dotfiles: "ignore" }));

  app.use("/api", authRoutes);
  app.use("/api", adminRoutes);
  app.use("/api", categoryRoutes);
  app.use("/api", productRoutes);
  app.use("/api", cartRoutes);
  app.use("/api", initialDataRoutes);
  app.use("/api", pageRoutes);
  app.use("/api", addressRoutes);
  app.use("/api", orderRoutes);
  app.use("/api", adminOrderRoute);

  app.use((req, res) => res.status(404).json({ error: "Not found" }));

  // Express 5 sends errors thrown in async handlers here
  app.use((error, req, res, next) => {
    if (res.headersSent) return next(error);
    if (error instanceof HttpError) {
      return res.status(error.status).json({ error: error.message, message: error.message });
    }
    if (error instanceof multer.MulterError) {
      const message = error.code === "LIMIT_FILE_SIZE" ? "Each image must be 2 MB or smaller" : "Upload rejected";
      return res.status(400).json({ error: message, message });
    }
    if (error.type === "entity.parse.failed" || error.type === "entity.too.large") {
      return res.status(400).json({ error: "Invalid request body" });
    }
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  });

  return app;
};
