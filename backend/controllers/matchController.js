import { query, queryOne } from "../config/db.js";
import { getTopMatches } from "../services/matching.service.js";

// @desc    Get recommended study partners for a specific course
// @route   GET /api/matches/:courseCode
// @access  Protected
export const getMatches = async (req, res) => {
  const { courseCode } = req.params;
  const userId = req.user.id;

  try {
    // 1. Get the course ID from courseCode
    const course = await queryOne("SELECT id FROM courses WHERE course_code = ?", [courseCode]);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // 2. Get current user's profile and availability
    const currentUser = await queryOne(
      "SELECT id, uName, study_preference, pace FROM users WHERE id = ?",
      [userId]
    );

    // 3. Get all other users enrolled in the same course
    const candidates = await query(
      `SELECT u.id, u.uName, u.study_preference, u.pace 
       FROM users u 
       JOIN enrollments e ON u.id = e.user_id 
       WHERE e.course_id = ? AND u.id != ?`,
      [course.id, userId]
    );

    if (candidates.length === 0) {
      return res.status(200).json([]);
    }

    // 4. Get availability for the current user and all candidates
    const userIds = [userId, ...candidates.map(c => c.id)];
    const availabilities = await query(
      "SELECT user_id, day_of_week, start_time, end_time FROM availability WHERE user_id IN (?)",
      [userIds]
    );

    // 5. Use the matching service to calculate scores and get top 5
    const topMatches = getTopMatches(currentUser, candidates, availabilities);

    res.status(200).json(topMatches);
  } catch (error) {
    console.error("Get matches error:", error);
    res.status(500).json({ message: "Server error while finding matches" });
  }
};
