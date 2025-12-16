const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/orders.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

// Danh sách đơn hàng (phân trang, tìm kiếm)
router.get("/", formData.none, controller.index);

// Xem chi tiết 1 đơn hàng
router.get("/:id", authStaff, controller.getById);

// Cập nhật trạng thái đơn hàng
router.put("/:id/status", formData.none, authStaff, controller.updateStatus);

// Cập nhật toàn bộ thông tin đơn hàng
router.put("/:id", formData.none, authStaff, controller.update);

// Xóa đơn hàng
router.delete("/:id", authStaff, controller.delete);

module.exports = router;
