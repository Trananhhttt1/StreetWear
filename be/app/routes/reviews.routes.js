const express = require("express");
const authJWT = require("../middlewares/authJWT");
const formData = require("../middlewares/formData");
const reviewController = require("../controllers/reviews.controller.js");

const router = express.Router();

// Tạo đánh giá – chỉ khách đã mua sản phẩm mới được phép
router.post("/create", authJWT, reviewController.create);

// Lấy danh sách đánh giá theo sản phẩm
router.get("/product/:MaSP", reviewController.listByProduct);

// Lấy danh sách đánh giá của chính khách hàng
router.get("/me", authJWT, reviewController.listByUser);

module.exports = router;
