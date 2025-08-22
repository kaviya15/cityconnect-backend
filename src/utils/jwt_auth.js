const User = require("../models/users");
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.SECRET;

const generateToken = (user) => {
  console.log("JWT SECRET", process.env.SECRET);
  return jwt.sign({ userId: user._id }, process.env.SECRET);
};

const verifyToken = async (token, secret) => {
  try {
    const decoded = jwt.verify(token, secret);
    console.log("decoded", decoded);
    const user = await User.findOne({ _id: decoded.userId }); // or decoded.email if you're storing email
    if (!user) return null;

    return {
      _id: user._id,
      name: user.name,
      email: user.email,
    };
  } catch (error) {
    console.log(error, "verify toke");
    return null;
  }
};

module.exports = { generateToken, verifyToken };
