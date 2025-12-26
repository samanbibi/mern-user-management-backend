const express = require("express");
const User = require("../models/User");
const router = express.Router();

/* CREATE USER */
router.post("/", async (req, res) => {
  try {
    const user = await User.create(req.body);
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/* GET ALL USERS (exclude deleted) */
router.get("/", async (req, res) => {
  const users = await User.find({ isDeleted: false });
  res.json(users);
});

/* GET USER BY ID */
router.get("/:id", async (req, res) => {
  const user = await User.findOne({
    _id: req.params.id,
    isDeleted: false
  });

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

/* UPDATE USER */
router.put("/:id", async (req, res) => {
  const user = await User.findOneAndUpdate(
    { _id: req.params.id, isDeleted: false },
    req.body,
    { new: true, runValidators: true }
  );

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

/* SOFT DELETE */
router.delete("/:id", async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { isDeleted: true },
    { new: true }
  );

  if (!user) return res.status(404).json({ message: "User not found" });
  res.json({ message: "User soft deleted" });
});
router.get("/stats/summary", async (req, res) => {
    const users = await User.find({ isDeleted: false });
  
    const totalUsers = users.length;
    const activeUsers = users.filter(u => u.isActive).length;
    const averageAge =
      users.reduce((sum, u) => sum + u.age, 0) / totalUsers;
  
    res.json({ totalUsers, activeUsers, averageAge });
  });
  

module.exports = router;
