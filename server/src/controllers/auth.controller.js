import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { 
  registerSchema, 
  loginSchema 
} from "../validators/auth.validator.js";
import {
  generateToken,
  cookieOptions
} from "../utils/jwt.js";

export const register = async (req, res) => {
  try {
    // Validate user input
    const result = registerSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const { name, email, password } = result.data;

    // Check existing user
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Unable to register with this email",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency,
      },
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Unable to register with this email",
      });
    }

    console.error("Registration failed:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

const dummyHash = bcrypt.hashSync("UnusedDummyPassword!2026", 12);

export const login = async (req, res) => {
  try {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: result.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        })),
      });
    }

    const { email, password } = result.data;

    // Find registered user
    const user = await User.findOne({ email })
      .select("+password");

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user?.password || dummyHash
    );

    if (!user || !isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Generate JWT
    const token = generateToken(user._id);

    // Store JWT in HttpOnly cookie
    res.cookie("expense_token", token, {
      ...cookieOptions,
      maxAge: 60 * 60 * 1000,
    });

    res.set("Cache-Control", "no-store");

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        currency: user.currency,
      },
    });

  } catch (error) {
    console.error("Login failed:", error.name);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};