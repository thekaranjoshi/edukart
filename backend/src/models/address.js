const mongoose = require("mongoose");

// C
const addressSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  mobileNumber: { type: String, required: true, trim: true },
  pinCode: { type: String, required: true, trim: true },
  locality: { type: String, required: true, trim: true, maxlength: 100 },
  address: { type: String, required: true, trim: true, maxlength: 200 },
  cityDistrictTown: { type: String, required: true, trim: true, maxlength: 60 },
  state: { type: String, required: true, trim: true, maxlength: 60 },
  landmark: { type: String, maxlength: 100 },
  alternatePhone: { type: String },
  addressType: { type: String, required: true, enum: ["home", "work"] },
});

// B
const userAddressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    address: [addressSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model("UserAddress", userAddressSchema);
