const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/reviews.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

// Lấy danh sách + tìm kiếm + phân trang
router.get("/", formData.none, controller.index);

// Chi tiết 1 đánh giá
router.get("/:MaSP/:MaKH", authStaff, controller.getById);

// Thêm mới
router.post("/", formData.none, authStaff, controller.create);

// Cập nhật
router.put("/:MaSP/:MaKH", formData.none, authStaff, controller.update);

// Xóa
router.delete("/:MaSP/:MaKH", authStaff, controller.delete);

module.exports = router;
