const express = require("express")
const router = express.Router()
const Order = require("../models/Order")
const { protect } = require("../middleware/auth")

// POST /api/orders  (protected)
router.post("/", protect, async (req, res) => {
  try {
    const { products, shippingAddress, paymentMethod, itemsTotal, shippingPrice, tax, total } =
      req.body

    if (!products || products.length === 0)
      return res.status(400).json({ message: "No products in order" })

    const order = await Order.create({
      user: req.user._id,
      products,
      shippingAddress,
      paymentMethod,
      itemsTotal,
      shippingPrice,
      tax,
      total,
    })

    res.status(201).json({ message: "Order placed successfully", order })
  } catch (err) {
    res.status(500).json({ message: "Order failed", error: err.message })
  }
})

// GET /api/orders/myorders  (protected)
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 })
    res.json(orders)
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" })
  }
})

// GET /api/orders/:id  (protected)
router.get("/:id", protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("user", "name email")
    if (!order) return res.status(404).json({ message: "Order not found" })
    res.json(order)
  } catch (err) {
    res.status(400).json({ message: "Invalid order ID" })
  }
})

module.exports = router
