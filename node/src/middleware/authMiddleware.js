const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.verifyAdmin = (req, res, next) => {
  try {
   
    const token = req.cookies.token

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "admin") {
      return res.status(403).json({ message: "Admin access denied" });
    }

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
