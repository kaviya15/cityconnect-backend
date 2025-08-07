const userService = require("../service/userService");
const { generateToken, verifyToken } = require("../utils/jwt_auth");
const { sendSuccessResponse, sendErrorResponse } = require("./Controller");

const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const newUser = await userService.registerUser(name, email, password);
    res.cookie("token", newUser.token, {
      httpOnly: true,
      SameSite: "None",
    });
    // const { token, ...rest } = newUser;
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getUser = async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const loginUser = async (req, res) => {
  try {
    console.log("login suer");
    const existingUser = await userService.loginUser(req.body);
    const { token, ...rest } = existingUser;

    // Set token as cookie (optional, only useful for browser apps)
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "None",
      secure: true,
      path: "/",
    });

    // ✅ Explicitly include token in JSON response
    console.log("login sucess", existingUser);
    sendSuccessResponse(res, existingUser);
  } catch (e) {
    console.log("login error", e);
    sendErrorResponse(res, e);
  }
};

const resetPassword = async (req, res) => {
  try {
    const existingUser = await userService.resetPassword(req.body);
    const { token, ...rest } = existingUser;
    if (existingUser) {
      res.cookie("token", token, {
        httpOnly: true, // Makes the cookie inaccessible to JavaScript
        sameSite: "None", // Allow cross-origin cookies
        secure: true, // Set to false for local dev (no HTTPS)
        path: "/",
      });

      sendSuccessResponse(res, rest);
    }
  } catch (e) {
    sendErrorResponse(res, e);
  }
};

const getUserProfile = async (req, res) => {
  try {
    const userProfile = await userService.getUserProfile(req.params.id);
    console.log(req.params.id, "req.params.id");
    if (userProfile.error) {
      return res
        .status(result.statusCode || 500)
        .json({ message: userProfile.error });
    }
    res.json(userProfile);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const logout = async (req, res) => {
  try {
    if (req.cookies.token) {
      res.clearCookie("token", {
        httpOnly: true,
      });
      sendSuccessResponse(res, "Logged out ");
    }
  } catch (err) {
    sendErrorResponse(res, "Failed to logout");
  }
};

const authentication = async (req, res) => {
  const authHeader = req.headers.authorization; // lowercase
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ valid: false, message: "Unauthorized: Missing token" });
  }

  const token = authHeader.split(" ")[1]; // Extract actual token
  console.log(token, process.env.SECRET, "tokennnn");
  try {
    const user = await verifyToken(token, process.env.SECRET);
    if (!user) {
      return res
        .status(401)
        .json({ valid: false, message: "Invalid or expired token" });
    }

    return res.status(200).json({ valid: true, user }); // valid token
  } catch (err) {
    return res
      .status(401)
      .json({ valid: false, message: "Token verification failed" });
  }
};

module.exports = {
  registerUser,
  getUser,
  loginUser,
  getUserProfile,
  logout,
  authentication,
  resetPassword,
};
