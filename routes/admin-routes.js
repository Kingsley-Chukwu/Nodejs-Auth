const express = require("express");
const authMiddleWare = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middlware");
const router = express.Router();

router.get("/welcome", authMiddleWare, adminMiddleware, (req, res) => {
  res.json({
    message: "Welcome to the admin page",
  });
});

module.exports = router;
