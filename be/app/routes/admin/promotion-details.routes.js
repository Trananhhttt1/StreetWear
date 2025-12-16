const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/promotion-details.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

router.get("/", formData.none, controller.index);              // danh sách + tìm kiếm + phân trang
router.get("/:MaKM/:MaSP", authStaff, controller.getById);     // xem chi tiết
router.post("/", formData.none, authStaff, controller.create); // thêm mới
router.delete("/:MaKM/:MaSP", authStaff, controller.delete);   // xóa liên kết

module.exports = router;
