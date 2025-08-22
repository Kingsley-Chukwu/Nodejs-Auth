const express = require("express");
const authMiddleWare = require("../middleware/auth-middleware");
const adminMiddleware = require("../middleware/admin-middlware");
const imageMiddleware = require("../middleware/imageMiddleware");
const {
  uploadImageController,
  fetchImagesController,
  deleteImageController,
} = require("../controllers/imageController");

const router = express.Router();

// Upload the image
router.post(
  "/upload",
  authMiddleWare,
  adminMiddleware,
  imageMiddleware.single("image"),
  uploadImageController
);

// To get all the uploaded images
router.get("/get", authMiddleWare, fetchImagesController);

// To delete an image by ID
// 68835c07d1971b3cf9b74234
router.delete("/:id", authMiddleWare, adminMiddleware, deleteImageController);
module.exports = router;
