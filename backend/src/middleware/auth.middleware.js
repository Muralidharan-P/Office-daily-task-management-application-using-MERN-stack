import mongoose from "mongoose";
import User from "../models/User.js";
import { verifyToken } from "../utils/token.js";

export const authenticate = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication token is required",
    });
  }

  const token = authorization.slice(7).trim();

  let decoded;

  try {
    decoded = verifyToken(token);
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token",
    });
  }

  if (
    typeof decoded.sub !== "string" ||
    !mongoose.isValidObjectId(decoded.sub)
  ) {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  try {
    const user = await User.findById(decoded.sub)
      .select("name email role teamId isActive");

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Account unavailable or inactive",
      });
    }

    req.user = user;

    next();

  } catch (error) {
    console.error("Authentication failed:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};