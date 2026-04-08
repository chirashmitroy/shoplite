const express  = require("express")
const mongoose = require("mongoose")
const cors     = require("cors")
require("dotenv").config()

const app = express()
app.use(cors())
app.use(express.json())
app.use("/uploads", express.static("uploads"))

app.use("/api/auth",     require("./routes/authRoutes"))
app.use("/api/products", require("./routes/productRoutes"))
app.use("/api/payment",  require("./routes/paymentRoutes"))
app.use("/api/orders",   require("./routes/orderRoutes"))

app.get("/", (req, res) => res.json({ message: "ShopLite API running ✓" }))

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✓ MongoDB connected")
    app.listen(process.env.PORT, () =>
      console.log(`✓ Server running on http://localhost:${process.env.PORT}`)
    )
  })
  .catch(err => { console.error(err); process.exit(1) })
