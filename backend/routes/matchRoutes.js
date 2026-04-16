import express from "express";
import { getMatches } from "../controllers/matchController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Get matches for a specific course code
router.get("/:courseCode", protect, getMatches);

export default router;
