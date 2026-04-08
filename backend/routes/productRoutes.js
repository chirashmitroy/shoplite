const express = require("express")
const multer  = require("multer")
const path    = require("path")
const Product = require("../models/Product")
const protect = require("../middleware/auth")
const router  = express.Router()

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename:    (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
})
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    /jpeg|jpg|png|webp/.test(path.extname(file.originalname).toLowerCase())
      ? cb(null, true) : cb(new Error("Images only"))
  }
})

// Auto-seed sample products on first run
const seed = async () => {
  const count = await Product.countDocuments()
  if (count > 0) return
  await Product.insertMany([
    {
      name: "Wireless Headphones",
      description: "Premium noise-cancelling headphones with 30hr battery life.",
      price: 2999, category: "Electronics", stock: 15,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
      name: "Running Shoes",
      description: "Lightweight mesh shoes built for speed and comfort.",
      price: 1499, category: "Sports", stock: 20,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      name: "Travel Backpack",
      description: "30L waterproof backpack with laptop compartment.",
      price: 999, category: "Bags", stock: 25,
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
      name: "Smart Watch",
      description: "Track fitness, sleep and notifications all day.",
      price: 4999, category: "Electronics", stock: 10,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
      name: "Sunglasses",
      description: "UV400 polarized lenses with lightweight titanium frame.",
      price: 799, category: "Fashion", stock: 30,
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400"
    },
    {
      name: "Insulated Mug",
      description: "Keeps drinks hot 12hrs, cold 24hrs. 500ml capacity.",
      price: 499, category: "Kitchen", stock: 40,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400"
    },
    {
      name: "Bluetooth Speaker",
      description: "360° sound, IPX7 waterproof, 20hr playtime.",
      price: 1999, category: "Electronics", stock: 12,
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"
    },
    {
      name: "Yoga Mat",
      description: "6mm thick non-slip mat with carrying strap.",
      price: 699, category: "Sports", stock: 18,
      image: "https://images.unsplash.com/photo-1601925228689-e7f8eddd7f8d?w=400"
    }
  ])
  console.log("✓ Sample products seeded")
}
seed()

// GET all products (with optional search & category filter)
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query
    const query = {}
    if (search)   query.name     = { $regex: search, $options: "i" }
    if (category) query.category = category
    const products = await Product.find(query).sort({ createdAt: -1 })
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

// GET single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: "Product not found" })
    res.json(product)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

// POST create product with image upload (protected)
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body
    if (!name || !price) return res.status(400).json({ message: "Name and price are required" })
    const image   = req.file ? `/uploads/${req.file.filename}` : ""
    const product = await Product.create({
      name, description, price: Number(price),
      category: category || "General",
      stock: Number(stock) || 10,
      image
    })
    res.status(201).json(product)
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

// DELETE product (protected)
router.delete("/:id", protect, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id)
    res.json({ message: "Product deleted" })
  } catch (err) {
    res.status(500).json({ message: "Server error" })
  }
})

module.exports = router
