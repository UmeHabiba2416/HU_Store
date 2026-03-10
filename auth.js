const jwt = require("jsonwebtoken")
const User = require("../models/User")

const protect = async (req, res, next) => {
  let token
  const auth = req.headers.authorization

  if (auth && auth.startsWith("Bearer ")) {
    try {
      token = auth.split(" ")[1]
      const decoded = jwt.verify(token, process.env.JWT_SECRET)
      req.user = await User.findById(decoded.id).select("-password")
      return next()
    } catch (err) {
      return res.status(401).json({ message: "Token invalid or expired" })
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" })
  }
}

module.exports = { protect }
