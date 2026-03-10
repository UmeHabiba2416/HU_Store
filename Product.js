const mongoose = require("mongoose")

const ReviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    name: String,
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: String,
  },
  { timestamps: true }
)

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number },
    image: { type: String, required: true },
    images: [String],
    category: { type: String, required: true },
    brand: { type: String, required: true },
    rating: { type: Number, default: 4.0 },
    numReviews: { type: Number, default: 0 },
    description: { type: String, required: true },
    features: [String],
    stock: { type: Number, default: 100 },
    badge: { type: String, default: "" }, // e.g. "Best Seller", "New", "Deal"
    reviews: [ReviewSchema],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
)

module.exports = mongoose.model("Product", ProductSchema)
