import { query, queryOne } from "../config/db.js";

// @desc    Add a course to user profile
// @route   POST /api/users/addcourse
// @access  Protected
export const addCourse = async (req, res) => {
  const { course_code } = req.body;
  const userId = req.user.id;

  try {
    // 1. Find the course id from course_code
    const course = await queryOne("SELECT id FROM courses WHERE course_code = ?", [course_code]);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // 2. Check if already enrolled
    const existing = await queryOne(
      "SELECT * FROM enrollments WHERE user_id = ? AND course_id = ?",
      [userId, course.id]
    );
    if (existing) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    // 3. Add enrollment
    await query("INSERT INTO enrollments (user_id, course_id) VALUES (?, ?)", [userId, course.id]);

    res.status(200).json({ message: "Course added successfully" });
  } catch (error) {
    console.error("Add course error:", error);
    res.status(500).json({ message: "Server error while adding course" });
  }
};

// @desc    Edit user availability schedule
// @route   POST /api/users/editschedule
// @access  Protected
export const editSchedule = async (req, res) => {
  const { schedule } = req.body; // Array of { day_of_week, start_time, end_time }
  const userId = req.user.id;

  if (!Array.isArray(schedule)) {
    return res.status(400).json({ message: "Schedule must be an array" });
  }

  try {
    // We'll do this in a simple sequence (simulating a transaction in logic)
    // 1. Delete old availability
    await query("DELETE FROM availability WHERE user_id = ?", [userId]);

    // 2. Insert new availability records
    if (schedule.length > 0) {
      const values = schedule.map((s) => [userId, s.day_of_week, s.start_time, s.end_time]);
      // Note: query helper might need adjustment for bulk insert if it only uses pool.execute
      // But for simplicity with current query helper:
      for (const item of schedule) {
        await query(
          "INSERT INTO availability (user_id, day_of_week, start_time, end_time) VALUES (?, ?, ?, ?)",
          [userId, item.day_of_week, item.start_time, item.end_time]
        );
      }
    }

    res.status(200).json({ message: "Schedule updated successfully" });
  } catch (error) {
    console.error("Edit schedule error:", error);
    res.status(500).json({ message: "Server error while updating schedule" });
  }
};

// @desc    Filter users by course code
// @route   POST /api/users/filter
// @access  Protected
export const filterUsersByCourse = async (req, res) => {
  const { course_code } = req.body;

  if (!course_code) {
    return res.status(400).json({ message: "Course code is required" });
  }

  try {
    const users = await query(
      `SELECT u.id, u.uName, u.email, u.uLevel, u.study_preference, u.pace 
       FROM users u 
       JOIN enrollments e ON u.id = e.user_id 
       JOIN courses c ON e.course_id = c.id 
       WHERE c.course_code = ?`,
      [course_code]
    );

    res.status(200).json(users);
  } catch (error) {
    console.error("Filter users error:", error);
    res.status(500).json({ message: "Server error while filtering users" });
  }
};

// @desc    Get all registered students
// @route   GET /api/users/getallstudents
// @access  Protected
export const getAllStudents = async (req, res) => {
  try {
    const students = await query(
      "SELECT id, uName, email, uLevel, study_preference, pace FROM users"
    );
    res.status(200).json(students);
  } catch (error) {
    console.error("Get all students error:", error);
    res.status(500).json({ message: "Server error while fetching students" });
  }
};

// @desc    Filter students by level
// @route   POST /api/users/filterlevel
// @access  Protected
export const filterByLevel = async (req, res) => {
  const { level } = req.body;

  if (!level) {
    return res.status(400).json({ message: "Academic level is required" });
  }

  try {
    const students = await query(
      "SELECT id, uName, email, uLevel, study_preference, pace FROM users WHERE uLevel = ?",
      [level]
    );
    res.status(200).json(students);
  } catch (error) {
    console.error("Filter by level error:", error);
    res.status(500).json({ message: "Server error while filtering by level" });
  }
};

// @desc    Create a new study group
// @route   POST /api/users/creategroup
// @access  Protected
export const createGroup = async (req, res) => {
  const { group_name, group_description, course_id, max_members } = req.body;
  const userId = req.user.id;

  try {
    // 1. Create the group
    const results = await query(
      "INSERT INTO `groups` (group_name, group_description, course_id, created_by, max_members, current_members) VALUES (?, ?, ?, ?, ?, ?)",
      [group_name, group_description, course_id, userId, max_members || 5, 1]
    );

    const groupId = results.insertId;

    // 2. Add the creator as the first member
    await query("INSERT INTO group_members (group_id, user_id) VALUES (?, ?)", [groupId, userId]);

    res.status(201).json({
      message: "Group created successfully",
      data: { id: groupId, group_name, group_description, course_id, created_by: userId },
    });
  } catch (error) {
    console.error("Create group error:", error);
    res.status(500).json({ message: "Server error while creating group" });
  }
};

// @desc    Join an existing study group
// @route   POST /api/users/joingroup
// @access  Protected
export const joinGroup = async (req, res) => {
  const { group_id } = req.body;
  const userId = req.user.id;

  try {
    // 1. Check if group exists and has space
    const group = await queryOne("SELECT * FROM `groups` WHERE id = ?", [group_id]);
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    if (group.current_members >= group.max_members) {
      return res.status(400).json({ message: "Group is full" });
    }

    // 2. Check if user is already a member
    const existingMember = await queryOne(
      "SELECT * FROM group_members WHERE group_id = ? AND user_id = ?",
      [group_id, userId]
    );
    if (existingMember) {
      return res.status(400).json({ message: "You are already a member of this group" });
    }

    // 3. Join group
    await query("INSERT INTO group_members (group_id, user_id) VALUES (?, ?)", [group_id, userId]);

    // 4. Update current_members count
    await query("UPDATE `groups` SET current_members = current_members + 1 WHERE id = ?", [group_id]);

    res.status(200).json({ message: "Joined group successfully" });
  } catch (error) {
    console.error("Join group error:", error);
    res.status(500).json({ message: "Server error while joining group" });
  }
};

// @desc    Get members of a group
// @route   GET /api/users/groups/:groupId/members
// @access  Protected
export const getGroupMembers = async (req, res) => {
  const { groupId } = req.params;

  try {
    const members = await query(
      `SELECT u.id, u.uName, u.email, u.uLevel 
       FROM users u 
       JOIN group_members gm ON u.id = gm.user_id 
       WHERE gm.group_id = ?`,
      [groupId]
    );

    res.status(200).json(members);
  } catch (error) {
    console.error("Get group members error:", error);
    res.status(500).json({ message: "Server error while fetching group members" });
  }
};
