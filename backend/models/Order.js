const mongoose = require("mongoose")
const orderSchema = new mongoose.Schema({
  user:          { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items:         [{ name: String, price: Number, qty: Number, image: String }],
  total:         { type: Number, required: true },
  address:       { type: String, required: true },
  city:          { type: String, required: true },
  transactionId: { type: String },
  status:        { type: String, default: "paid" }
}, { timestamps: true })
module.exports = mongoose.model("Order", orderSchema)
