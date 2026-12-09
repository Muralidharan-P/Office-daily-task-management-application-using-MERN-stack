import User from "../models/User.js";
import { comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/token.js";

export const loginUser = async (email, password) => {
  const user = await User.findOne({ email })
    .select("+passwordHash");

  if (!user) {
    return null;
  }

  const isPasswordValid = await comparePassword(
    password,
    user.passwordHash
  );

  if (!isPasswordValid || !user.isActive) {
    return null;
  }

  const token = generateToken(user._id);

  return {
    token,
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      teamId: user.teamId,
    },
  };
};