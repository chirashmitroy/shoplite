const express  = require("express")
const bcrypt   = require("bcryptjs")
const jwt      = require("jsonwebtoken")
const { body } = require("express-validator")
const User     = require("../models/User")
const validate = require("../middleware/validate")
const protect  = require("../middleware/auth")
const router   = express.Router()

router.post("/register",
  [
    body("name").notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be 6+ characters")
  ],
  validate,
  async (req, res) => {
    try {
      const { name, email, password } = req.body
      if (await User.findOne({ email }))
        return res.status(400).json({ message: "Email already registered" })
      const hashed = await bcrypt.hash(password, 10)
      const user   = await User.create({ name, email, password: hashed })
      const token  = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
      res.status(201).json({ token, user: { id: user._id, name: user.name, email: user.email } })
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)

router.post("/login",
  [
    body("email").isEmail().withMessage("Valid email required"),
    body("password").notEmpty().withMessage("Password required")
  ],
  validate,
  async (req, res) => {
    try {
      const { email, password } = req.body
      const user = await User.findOne({ email })
      if (!user || !(await bcrypt.compare(password, user.password)))
        return res.status(400).json({ message: "Invalid email or password" })
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" })
      res.json({ token, user: { id: user._id, name: user.name, email: user.email } })
    } catch (err) {
      res.status(500).json({ message: "Server error" })
    }
  }
)

router.get("/profile", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password")
    res.json(user)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
