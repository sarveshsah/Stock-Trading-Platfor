const jwt = require("jsonwebtoken");
const { UserModel } = require("../model/Usermodel");

module.exports.userVerification = async (req, res, next) => {
  const token = req.cookies?.token;
  if (!token) {
    return res.status(401).json({ status: false, message: "Authentication required" });
  }

  try {
    const { id } = jwt.verify(token, process.env.TOKEN_KEY);
    const user = await UserModel.findById(id);
    if (!user) {
      return res.status(401).json({ status: false, message: "Invalid authentication token" });
    }

    req.user = user;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return res.status(401).json({ status: false, message: "Invalid authentication token" });
    }
    console.error(error);
    return res.status(500).json({ status: false, message: "Unable to verify authentication" });
  }
};