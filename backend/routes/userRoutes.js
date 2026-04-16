import express from "express";
import { signup, login } from "../controllers/authController.js";
import { addCourse, editSchedule, filterUsersByCourse, filterByLevel, getAllStudents } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// --- Auth Routes ---
router.post("/register", signup);
router.post("/login", login);

// --- Profile Routes (Protected) ---
router.post("/addcourse", protect, addCourse);
router.post("/editschedule", protect, editSchedule);
router.post("/filter", protect, filterUsersByCourse);
router.get("/getallstudents", protect, getAllStudents);
router.post("/filterlevel", protect, filterByLevel);

// --- Group Routes (Protected) ---
import { createGroup, joinGroup, getGroupMembers } from "../controllers/userController.js";
router.post("/creategroup", protect, createGroup);
router.post("/joingroup", protect, joinGroup);
router.get("/groups/:groupId/members", protect, getGroupMembers);

// Protected profile test route
router.get("/profile", protect, (req, res) => {
  res.json({ message: "You have accessed a protected route!", user: req.user });
});

export default router;
