import { loginSchema } from "../validators/auth.validator.js";
import { loginUser } from "../services/auth.service.js";

export const login = async (req, res) => {
  try {
    const validation = loginSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: validation.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const { email, password } = validation.data;

    const result = await loginUser(email, password);

    if (!result) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token: result.token,
      user: result.user,
    });

  } catch (error) {
    console.error("Login failed:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const getMe = (req, res) => {
  const user = req.user;

  return res.status(200).json({
    success: true,
    message: "User profile fetched successfully",
    user: {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role,
      teamId: user.teamId,
    },
  });
};