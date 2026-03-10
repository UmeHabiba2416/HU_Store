const express = require("express")
const router = express.Router()
const jwt = require("jsonwebtoken")
const User = require("../models/User")
const { protect } = require("../middleware/auth")

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" })

// POST /api/users/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" })

    const exists = await User.findOne({ email })
    if (exists) return res.status(400).json({ message: "Email already registered" })

    const user = await User.create({ name, email, password })
    res.status(201).json({
      message: "Account created",
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ message: "Signup failed", error: err.message })
  }
})

// POST /api/users/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await User.findOne({ email })
    if (!user || !(await user.comparePassword(password)))
      return res.status(401).json({ message: "Invalid email or password" })

    res.json({
      message: "Login successful",
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ message: "Login failed", error: err.message })
  }
})

// GET /api/users/profile
router.get("/profile", protect, async (req, res) => {
  res.json(req.user)
})

module.exports = router
