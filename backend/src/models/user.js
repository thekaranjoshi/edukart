const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true, maxlength: 100 },
    lastName: { type: String, required: true, trim: true, maxlength: 100 },
    username: { type: String, required: true, trim: true, unique: true, lowercase: true },
    email: { type: String, required: true, trim: true, unique: true, lowercase: true },
    // never returned by queries unless asked for with .select("+hash_password")
    hash_password: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin", "super-admin"], default: "user" },
    contactNumber: { type: String },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete ret.hash_password;
        return ret;
      },
    },
  }
);

userSchema.virtual("fullName").get(function () {
  return `${this.firstName} ${this.lastName}`;
});

userSchema.methods.authenticate = function (password) {
  return bcrypt.compare(password, this.hash_password);
};

module.exports = mongoose.model("User", userSchema);
