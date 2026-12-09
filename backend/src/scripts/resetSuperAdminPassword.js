import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";
import { ROLES } from "../constants/roles.js";
import { hashPassword } from "../utils/password.js";

const resetSuperAdminPassword = async () => {
  try {
    const password = process.env.SUPER_ADMIN_PASSWORD;

    if (
      !password ||
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new Error("Invalid password length");
    }

    await connectDB();

    const user = await User.findOne({
      role: ROLES.SUPER_ADMIN,
    });

    if (!user) {
      throw new Error("Super Admin not found");
    }

    user.passwordHash = await hashPassword(password);

    await user.save();

    console.log("Super Admin password updated successfully");

  } catch (error) {
    console.error("Password reset failed:", error.name);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed");
  }
};

resetSuperAdminPassword();