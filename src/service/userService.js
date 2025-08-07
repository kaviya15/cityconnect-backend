const bcrypt = require("bcrypt");
const userRepository = require("../repository/user");
const { generateToken } = require("../utils/jwt_auth");
const User = require("../models/users");
const Issue = require("../models/IssueModel");
const registerUser = async (name, email, password) => {
  const existingUser = await userRepository.findByEmail(email);
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await userRepository.createUser({
    name,
    email,
    password: hashedPassword,
  });
  console.log("reg users", user);
  const token = generateToken(user);
  return {
    email: user.email,
    name: user.name,
    _id: user._id,
    token,
  };
};

const resetPassword = async (body) => {
  const { email, password } = body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = userRepository.resetPassword(email, hashedPassword);
  token = "";
  //   let token = generateToken(user.email);
  return { email, token, name: user.name, _id: user._id };
};
const loginUser = async (body) => {
  const { email, password } = body;
  const existingUser = await userRepository.findByEmail(email);

  if (!existingUser) {
    throw new Error("No user found with this email");
  }

  const passmatch = await bcrypt.compare(password, existingUser.password);
  if (!passmatch) {
    throw new Error("Invalid password");
  }

  const { _id, email: userEmail, name } = existingUser;
  const token = generateToken(existingUser);
  return { email: userEmail, token, name, _id };
};

const getUserProfile = async (userId) => {
  try {
    // 1. Find the user by ID
    const user = await User.findById(userId).lean(); // .lean() improves read performance
    if (!user) return { error: "User not found", statusCode: 404 };

    // 2. Get the followed county names only
    const followedCountyNames = user.followed_counties.map(
      (c) => c.county_name
    );

    // 3. Count how many issues the user has created
    const issueCount = await Issue.countDocuments({ userId });

    // 4. Return the profile details
    return {
      name: user.name,
      followedCounties: followedCountyNames,
      issuesCreated: issueCount,
    };
  } catch (err) {
    console.error("Error in getUserProfile:", err);
    throw new Error(err + " issue in user service layer");
  }
};

const getUserById = async (userId) => userRepository.findById(userId);

module.exports = {
  registerUser,
  getUserById,
  getUserProfile,
  loginUser,
  resetPassword,
};
