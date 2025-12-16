const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/promotions.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

router.get("/all", formData.none, controller.allPromotions);           // danh sách, tìm kiếm, phân trang

router.get("/", formData.none, controller.index);           // danh sách, tìm kiếm, phân trang
router.get("/:id", authStaff, controller.getById);          // xem chi tiết
router.post("/", formData.none, authStaff, controller.create); // thêm mới
router.put("/:id", formData.none, authStaff, controller.update); // cập nhật
router.delete("/:id", authStaff, controller.delete);        // xóa

module.exports = router;
