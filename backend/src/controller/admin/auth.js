const { signInAs } = require("../auth");

// There is no public admin sign up. The first admin is created with "npm run seed".
exports.signin = (req, res) => signInAs(["admin", "super-admin"], req, res);

exports.signout = (req, res) => {
  res.status(200).json({ message: "Signout successfully...!" });
};
