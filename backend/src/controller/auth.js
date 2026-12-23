const crypto = require("crypto");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const User = require("../models/user");
const config = require("../config");
const { badRequest } = require("../common-middleware/validate");

const generateJwtToken = (_id, role) =>
  jwt.sign({ _id, role }, config.jwtSecret, { expiresIn: "1d", algorithm: "HS256" });

// the same message for a wrong email and a wrong password
const INVALID = "Invalid email or password";

const publicUser = ({ _id, firstName, lastName, email, role, fullName, username }) => ({
  _id,
  firstName,
  lastName,
  email,
  role,
  fullName,
  username,
});

// shared by user and admin sign in
async function signInAs(roles, req, res) {
  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select("+hash_password");
  if (!user || !(await user.authenticate(req.body.password)) || !roles.includes(user.role)) {
    return res.status(400).json({ error: INVALID, message: INVALID });
  }
  res.status(200).json({ token: generateJwtToken(user._id, user.role), user: publicUser(user) });
}

exports.signup = async (req, res) => {
  const { firstName, lastName, password } = req.body;
  const email = req.body.email.toLowerCase();
  if (await User.exists({ email })) throw badRequest("User already registered");

  // the role is never taken from the request: sign up always creates a shopper
  await User.create({
    firstName,
    lastName,
    email,
    hash_password: await bcrypt.hash(password, 10),
    username: crypto.randomBytes(8).toString("hex"),
  });
  res.status(201).json({ message: "User Created Succesfully..!" });
};

exports.signin = (req, res) => signInAs(["user"], req, res);
exports.signInAs = signInAs;
