import express from "express";
import User from "../models/User.js";
import { verifyToken } from "../middleware/auth.js";

// GET /api/users
// Admin: all users
// Manager: users + managers
// User: themselves only

const router = express.Router();

router.get("/", verifyToken, async (req, res) => {
  try {
    const { role, _id } = req.user;
    let users = [];

    if (role === "Admin") {
      users = await User.find({}, "name email role createdAt");
    } else if (role === "Manager") {
      users = await User.find({ role: { $in: ["Manager", "User"] } }, "name email role createdAt");
    } else {
      users = await User.find({ _id }, "name email role created at");
    }

    res.json(users);
  } catch (err) {
    console.error("GET /users error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/users/me
// current user
router.get("/me", verifyToken, async (req, res) => {
  res.json(req.user);
});

// DELETE /api/users/:id
// self or admin only
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const current = req.user;
    const { id } = req.params;

    if (current.role !== "Admin" && current._id.toString() !== id) {
      return res.status(403).json({ message: "Unauthorized to delete this account" });
    }

    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: "User not found" });

    res.json({ message: "User deleted" });
  } catch (err) {
    console.error("DELETE /users/:id error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
