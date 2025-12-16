// routes/cart.routes.js
const express = require("express");
const authJWT = require("../middlewares/authJWT");
const formData = require("../middlewares/formData");
const cartController = require("../controllers/cart.controller.js");

const router = express.Router();

// Lấy danh sách giỏ hàng người dùng đang đăng nhập
router.get("/list", authJWT, cartController.list);

// Thêm sản phẩm vào giỏ hàng
router.post("/add", authJWT, formData.none, cartController.add);

// Cập nhật số lượng sản phẩm trong giỏ
router.put("/update", authJWT, formData.none, cartController.update);

// Xóa sản phẩm khỏi giỏ hàng
router.delete("/delete", authJWT, formData.none, cartController.delete);

router.post("/sync", authJWT, formData.none, cartController.sync);


module.exports = router;
