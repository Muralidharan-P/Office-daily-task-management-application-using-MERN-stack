import "dotenv/config";
import mongoose from "mongoose";

import connectDB from "../config/db.js";
import User from "../models/User.js";
import { ROLES } from "../constants/roles.js";
import { hashPassword } from "../utils/password.js";

const seedSuperAdmin = async () => {
  try {
    const name = process.env.SUPER_ADMIN_NAME?.trim();
    const email = process.env.SUPER_ADMIN_EMAIL
      ?.trim()
      .toLowerCase();
    const password = process.env.SUPER_ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error("Super Admin credentials are missing");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Invalid email address");
    }

    if (
      password.length < 12 ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      throw new Error("Invalid password length");
    }

    await connectDB();

    await User.init();

    const existingSuperAdmin = await User.findOne({
      role: ROLES.SUPER_ADMIN,
    });

    if (existingSuperAdmin) {
      console.log("Super Admin already exists");
      return;
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("Email already exists");
    }

    const passwordHash = await hashPassword(password);

    await User.create({
      name,
      email,
      passwordHash,
      role: ROLES.SUPER_ADMIN,
      teamId: null,
      isActive: true,
    });

    console.log("Super Admin created successfully");
    console.log(`Email: ${email}`);

  } catch (error) {
    console.error("Super Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Database connection closed");
  }
};

seedSuperAdmin();