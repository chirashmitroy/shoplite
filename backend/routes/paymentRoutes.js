const express = require("express")
const protect = require("../middleware/auth")
const router  = express.Router()

router.post("/checkout", protect, (req, res) => {
  const { amount, cardNumber, cardHolder } = req.body
  if (!amount || !cardNumber || !cardHolder)
    return res.status(400).json({ success: false, message: "All payment fields are required" })
  if (String(cardNumber).replace(/\s/g, "") === "0000000000000000")
    return res.status(402).json({ success: false, message: "Payment failed — card declined" })
  res.json({
    success: true,
    message: "Payment successful",
    transactionId: "TXN" + Date.now(),
    amount,
    timestamp: new Date().toISOString()
  })
})

module.exports = router
