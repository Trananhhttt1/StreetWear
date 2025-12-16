const express = require("express");
const controller = require("../../controllers/admin/dashboard.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

// Tổng hợp dashboard chính
router.get("/", authStaff, controller.summary);

// Chi tiết theo tháng (click vào tháng)
router.get("/month/:month", authStaff, controller.detailByMonth);

module.exports = router;
