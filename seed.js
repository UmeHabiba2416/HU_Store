require("dotenv").config()
const mongoose = require("mongoose")
const Product = require("./models/Product")

const products = [
  // Electronics
  {
    name: "Apple MacBook Pro 14-inch M3 Chip",
    price: 1599,
    originalPrice: 1999,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80",
      "https://images.unsplash.com/photo-1611186871525-9b7d4f73d31d?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Apple",
    rating: 4.8,
    numReviews: 2847,
    description:
      "Experience unprecedented performance with the Apple MacBook Pro featuring the M3 chip. With up to 22 hours of battery life, a stunning Liquid Retina XDR display, and the power to handle the most demanding pro workflows, this laptop redefines what a professional laptop can do.",
    features: [
      "Apple M3 chip with 8-core CPU and 10-core GPU",
      "16GB unified memory",
      "512GB SSD storage",
      "14.2-inch Liquid Retina XDR display",
      "Up to 22 hours battery life",
      "MagSafe 3 charging",
    ],
    stock: 45,
    badge: "Best Seller",
    isFeatured: true,
  },
  {
    name: "Sony WH-1000XM5 Wireless Headphones",
    price: 279,
    originalPrice: 399,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Sony",
    rating: 4.7,
    numReviews: 5621,
    description:
      "Industry-leading noise cancellation with the WH-1000XM5. Featuring 8 microphones and two processors for unprecedented noise cancellation. Up to 30 hours of battery life and crystal-clear hands-free calling.",
    features: [
      "Industry-leading noise cancellation",
      "30-hour battery life",
      "Multipoint connection (2 devices simultaneously)",
      "Speak-to-chat technology",
      "Quick charge: 3 min = 3 hours playback",
      "Foldable design for portability",
    ],
    stock: 120,
    badge: "Deal",
    isFeatured: true,
  },
  {
    name: "Samsung 65\" 4K QLED Smart TV",
    price: 897,
    originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1593359677879-a4bb92f829e1?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Samsung",
    rating: 4.6,
    numReviews: 3102,
    description:
      "Quantum dots bring over a billion shades of color to your screen with the Samsung 65\" QLED TV. Alexa and Google Assistant built-in, with Gaming Hub and 4K Upscaling for all your content.",
    features: [
      "65-inch QLED 4K display",
      "Quantum HDR+ technology",
      "120Hz refresh rate",
      "4 HDMI ports, 2 USB",
      "Built-in Alexa and Google Assistant",
      "Samsung Gaming Hub",
    ],
    stock: 30,
    badge: "30% Off",
    isFeatured: true,
  },
  {
    name: "iPhone 15 Pro Max 256GB",
    price: 1199,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Apple",
    rating: 4.9,
    numReviews: 8943,
    description:
      "iPhone 15 Pro Max. Forged in titanium and featuring the groundbreaking A17 Pro chip, a customizable Action button, and the most powerful iPhone camera system ever.",
    features: [
      "A17 Pro chip",
      "48MP main camera with 5x optical zoom",
      "Titanium design",
      "USB 3 speeds with USB-C",
      "Action Button",
      "All-day battery life",
    ],
    stock: 60,
    badge: "New",
    isFeatured: false,
  },
  {
    name: "iPad Pro 11-inch M4",
    price: 999,
    originalPrice: 999,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Apple",
    rating: 4.8,
    numReviews: 1240,
    description:
      "The ultimate iPad experience with the M4 chip. Stunningly thin design with the most advanced display ever in iPad, featuring nano-texture glass option and ProMotion technology.",
    features: [
      "Apple M4 chip",
      "11-inch Ultra Retina XDR display",
      "Nano-texture glass option",
      "Apple Pencil Pro support",
      "WiFi 6E + Bluetooth 5.3",
      "All-day battery life",
    ],
    stock: 55,
    badge: "New",
    isFeatured: true,
  },
  {
    name: "Logitech MX Master 3S Mouse",
    price: 89,
    originalPrice: 109,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Logitech",
    rating: 4.7,
    numReviews: 4530,
    description:
      "The MX Master 3S is the most advanced master series mouse yet — featuring an 8K DPI sensor, quiet clicks, and the MagSpeed electromagnetic scroll wheel that lets you scroll a mile of content in seconds.",
    features: [
      "8000 DPI high-precision sensor",
      "Quiet Click buttons",
      "MagSpeed electromagnetic scrolling",
      "70-day battery life",
      "Connects to 3 devices",
      "USB-C charging",
    ],
    stock: 200,
    badge: "",
    isFeatured: false,
  },
  // Fashion
  {
    name: "Nike Air Max 270 React",
    price: 129,
    originalPrice: 160,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
      "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&q=80",
    ],
    category: "Fashion",
    brand: "Nike",
    rating: 4.5,
    numReviews: 6712,
    description:
      "The Nike Air Max 270 React combines two of Nike's most innovative technologies — Air Max 270 and React foam — for a shoe that looks and feels amazing. Perfect for everyday wear with all-day comfort.",
    features: [
      "Air Max 270 unit in heel",
      "React foam midsole",
      "Mesh upper for breathability",
      "Rubber outsole for traction",
      "Available in multiple colorways",
    ],
    stock: 75,
    badge: "Best Seller",
    isFeatured: true,
  },
  {
    name: "Levi's 501 Original Fit Jeans",
    price: 59,
    originalPrice: 79,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80",
    ],
    category: "Fashion",
    brand: "Levi's",
    rating: 4.4,
    numReviews: 9230,
    description:
      "The original jean since 1873. The Levi's 501 is the original straight fit jean with signature button fly. Made with 100% cotton denim, these jeans get better with every wash and wear.",
    features: [
      "100% cotton denim",
      "Original straight fit",
      "Button fly closure",
      "5-pocket styling",
      "Machine washable",
    ],
    stock: 150,
    badge: "",
    isFeatured: false,
  },
  // Home & Kitchen
  {
    name: "Instant Pot Duo 7-in-1 Pressure Cooker",
    price: 89,
    originalPrice: 119,
    image: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1585515320310-259814833e62?w=600&q=80",
    ],
    category: "Home & Kitchen",
    brand: "Instant Pot",
    rating: 4.7,
    numReviews: 15430,
    description:
      "The world's best-selling multi-cooker. 7-in-1 functionality: pressure cooker, slow cooker, rice cooker, steamer, sauté, yogurt maker, and warmer. 6-quart capacity perfect for families.",
    features: [
      "7-in-1 multi-cooker",
      "6-quart capacity",
      "13 one-touch programs",
      "Up to 70% faster cooking",
      "Dishwasher safe parts",
      "10+ safety features",
    ],
    stock: 200,
    badge: "Best Seller",
    isFeatured: true,
  },
  {
    name: "Nespresso Vertuo Next Coffee Machine",
    price: 149,
    originalPrice: 199,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    ],
    category: "Home & Kitchen",
    brand: "Nespresso",
    rating: 4.6,
    numReviews: 7821,
    description:
      "Brew barista-quality coffee at home with the Nespresso Vertuo Next. Uses centrifusion technology to brew 5 different cup sizes from espresso to alto. WiFi connected with automatic capsule detection.",
    features: [
      "Centrifusion brewing technology",
      "5 cup sizes: Espresso to Alto",
      "WiFi connected",
      "Automatic capsule recognition",
      "Fast heat-up: 30 seconds",
      "Energy-saving auto-off",
    ],
    stock: 85,
    badge: "Deal",
    isFeatured: false,
  },
  // Books
  {
    name: "Atomic Habits by James Clear",
    price: 14,
    originalPrice: 27,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80",
    ],
    category: "Books",
    brand: "Penguin Random House",
    rating: 4.9,
    numReviews: 45230,
    description:
      "The #1 New York Times bestseller. Over 15 million copies sold. Tiny Changes, Remarkable Results. An easy and proven way to build good habits and break bad ones through a framework backed by behavioral science.",
    features: [
      "#1 NYT Bestseller",
      "Over 15 million copies sold",
      "Paperback: 320 pages",
      "Practical 4-step framework",
      "Available in Kindle edition",
    ],
    stock: 500,
    badge: "Best Seller",
    isFeatured: true,
  },
  {
    name: "Kindle Paperwhite 11th Gen",
    price: 139,
    originalPrice: 159,
    image: "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=600&q=80",
    ],
    category: "Electronics",
    brand: "Amazon",
    rating: 4.8,
    numReviews: 22310,
    description:
      "The thinnest, lightest Kindle Paperwhite ever — with a flush-front design and 300 ppi glare-free display that reads like real paper, even in bright sunlight. Now with adjustable warm light and weeks of battery.",
    features: [
      "300 ppi glare-free display",
      "Adjustable warm light",
      "Waterproof (IPX8)",
      "8GB storage (thousands of books)",
      "Weeks of battery life",
      "USB-C charging",
    ],
    stock: 110,
    badge: "",
    isFeatured: true,
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected to MongoDB")

    await Product.deleteMany({})
    console.log("Cleared existing products")

    await Product.insertMany(products)
    console.log(`✅ Seeded ${products.length} products successfully`)

    mongoose.disconnect()
  } catch (err) {
    console.error("Seed error:", err)
    process.exit(1)
  }
}

seed()
