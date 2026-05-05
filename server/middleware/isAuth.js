import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token;

    // 🔴 If no token
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Token not provided",
      });
    }

    // ✅ Verify token using correct env variable
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 🔴 If token structure is wrong
    if (!decoded || !decoded.userId) {
      return res.status(401).json({
        success: false,
        message: "Not Authorized",
      });
    }

    // ✅ Attach user id to request
    req.id = decoded.userId;

    next();
  } catch (error) {
    console.log("Error in Auth function:", error);

    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }
};

export default isAuth;