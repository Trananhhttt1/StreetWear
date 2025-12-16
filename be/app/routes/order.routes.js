const express = require("express");
const authJWT = require("../middlewares/authJWT");
const formData = require("../middlewares/formData");
const orderController = require("../controllers/order.controller.js");

const router = express.Router();

// Tạo đơn hàng (COD hoặc MoMo)
router.post("/create", authJWT, formData.none, orderController.create);

// MoMo IPN – bắt buộc (MoMo gọi tới)
router.post("/momo-ipn", orderController.momoIPN);

// Danh sách đơn hàng
router.get("/list", authJWT, orderController.listOrders);

// Chi tiết đơn hàng theo ID
router.get("/:id", authJWT, orderController.orderDetail);

module.exports = router;
