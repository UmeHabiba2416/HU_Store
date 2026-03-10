const express = require("express")
const router = express.Router()
const Product = require("../models/Product")
const { protect } = require("../middleware/auth")

// GET /api/products  (with search, category, sort)
router.get("/", async (req, res) => {
  try {
    const { search, category, sort, featured } = req.query
    let query = {}

    if (search) query.name = { $regex: search, $options: "i" }
    if (category && category !== "all") query.category = category
    if (featured) query.isFeatured = true

    let sortOption = {}
    if (sort === "price_asc") sortOption = { price: 1 }
    else if (sort === "price_desc") sortOption = { price: -1 }
    else if (sort === "rating") sortOption = { rating: -1 }
    else sortOption = { createdAt: -1 }

    const products = await Product.find(query).sort(sortOption)
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products", error: err.message })
  }
})

// GET /api/products/categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Product.distinct("category")
    res.json(categories)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch categories" })
  }
})

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: "Product not found" })
    res.json(product)
  } catch (err) {
    res.status(400).json({ message: "Invalid product ID" })
  }
})

// POST /api/products/:id/review  (protected)
router.post("/:id/review", protect, async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: "Product not found" })

    const review = {
      user: req.user._id,
      name: req.user.name,
      rating: Number(req.body.rating),
      comment: req.body.comment,
    }

    product.reviews.push(review)
    product.numReviews = product.reviews.length
    product.rating =
      product.reviews.reduce((sum, r) => sum + r.rating, 0) / product.reviews.length

    await product.save()
    res.status(201).json({ message: "Review added" })
  } catch (err) {
    res.status(500).json({ message: "Review failed", error: err.message })
  }
})

module.exports = router
