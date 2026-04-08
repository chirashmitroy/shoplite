const express = require("express")
const Order   = require("../models/Order")
const protect = require("../middleware/auth")
const router  = express.Router()

router.post("/", protect, async (req, res) => {
  try {
    const { items, total, address, city, transactionId } = req.body
    if (!items || !total || !address || !city)
      return res.status(400).json({ message: "Missing order details" })
    const order = await Order.create({ user: req.user.id, items, total, address, city, transactionId })
    res.status(201).json(order)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
