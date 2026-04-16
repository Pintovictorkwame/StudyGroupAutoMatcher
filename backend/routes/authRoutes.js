import express from "express";
import { signup, login } from "../controllers/authController.js";

const router = express.Router();

// Register a new user
router.post("/register", signup);

// Login a user
router.post("/login", login);

// Protected profile route (test)
import { protect } from "../middleware/authMiddleware.js";
router.get("/profile", protect, (req, res) => {
  res.json({ message: "You have accessed a protected route!", user: req.user });
});

export default router;
