// routes/wishlist.routes.js
const express = require("express");
const authJWT = require("../middlewares/authJWT");
const formData = require("../middlewares/formData");
const wishlistController = require("../controllers/wishlist.controller.js");

const router = express.Router();

// Lấy danh sách yêu thích của người dùng
router.get("/list", authJWT, wishlistController.list);

// Thêm sản phẩm vào danh sách yêu thích
router.post("/add", authJWT, formData.none, wishlistController.add);

// Xóa sản phẩm khỏi danh sách yêu thích
router.delete("/delete", authJWT, formData.none, wishlistController.delete);

module.exports = router;
