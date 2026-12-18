import User from "../models/User.js";

const authMiddleware = async (req, res, next) => {
  try {
    // Check whether the session contains a user ID
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        success: false,
        message: "Authentication required. Please log in.",
      });
    }

    // Find the authenticated user in MongoDB
    const user = await User.findById(req.session.userId);

    // Check whether the user still exists
    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found. Please log in again.",
      });
    }

    // Attach user information to the request
    req.user = user;

    // Continue to the requested route
    next();
  } catch (error) {
    console.error("Authentication middleware error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Internal server error during authentication.",
    });
  }
};

export default authMiddleware;
