const express = require("express");
const env = require("dotenv");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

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

//environment variable or constants
env.config();

// mongodb connection
mongoose
  .connect(
    `mongodb+srv://${process.env.MONGO_DB_USER}:${process.env.MONGO_DB_PASSWORD}@YOUR-CLUSTER.mongodb.net/${process.env.MONGO_DB_DATABASE}?retryWrites=true&w=majority`,
    {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
      useFindAndModify: false,
    }
  )
  .then(() => {
    console.log("Database connected");
  });

app.use(cors());
app.use(express.json());
app.use("/public", express.static(path.join(__dirname, "uploads")));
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

const user = require("./models/user");
const category = require("./models/category");
const product = require("./models/product");
const order = require("./models/order");
const page = require("./models/page");
const cart = require("./models/cart");
const address = require("./models/address");

app.get("/user",(req,res)=>{
  user.find().exec((error, user) => {
    if (user)
      res.status(200).json({
        user
      });
})
});
app.get("/product",(req,res)=>{
  product.find().exec((error, product) => {
    if (product)
      res.status(200).json({
        product
      });
})
});
app.get("/category",(req,res)=>{
  category.find().exec((error, category) => {
    if (category)
      res.status(200).json({
        category
      });
})
});
app.get("/cart",(req,res)=>{
  cart.find().exec((error, cart) => {
    if (cart)
      res.status(200).json({
        cart
      });
})
});
app.get("/order",(req,res)=>{
  order.find().exec((error, order) => {
    if (order)
      res.status(200).json({
        order
      });
})
});
app.get("/page",(req,res)=>{
  page.find().exec((error, page) => {
    if (page)
      res.status(200).json({
        page
      });
})
});
app.get("/address",(req,res)=>{
  address.find().exec((error, address) => {
    if (address)
      res.status(200).json({
        address
      });
})
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
