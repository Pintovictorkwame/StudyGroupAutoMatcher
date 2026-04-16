import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { query, queryOne } from "../config/db.js";

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// @desc    Register a new user
// @route   POST /api/users/register
export const signup = async (req, res) => {
  const { name, email, password, level, study_preference, pace } = req.body;

  try {
    // Check if user already exists
    const existingUser = await queryOne("SELECT * FROM users WHERE email = ?", [email]);
    if (existingUser) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Insert new user
    const results = await query(
      "INSERT INTO users (uName, email, uPassword, uLevel, study_preference, pace) VALUES (?, ?, ?, ?, ?, ?)",
      [name, email, hashedPassword, level, study_preference, pace]
    );

    const newUser = {
      id: results.insertId,
      name,
      email,
      level,
      study_preference,
      pace,
    };

    res.status(201).json({
      message: "User registered successfully",
      data: newUser,
      token: generateToken(results.insertId),
    });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ message: "Server error during registration" });
  }
};

// @desc    Login a user
// @route   POST /api/users/login
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await queryOne("SELECT * FROM users WHERE email = ?", [email]);

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.uPassword);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Remove password before sending back
    delete user.uPassword;

    res.status(200).json({
      message: "Login successful",
      data: user,
      token: generateToken(user.id),
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};
