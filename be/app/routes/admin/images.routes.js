
const express = require("express");
const router = express.Router();
const controller = require("../../controllers/admin/images.controller");
const formData = require("../../middlewares/formData");
const authStaff = require("../../middlewares/authStaff");

// Upload nhiều ảnh
router.get("/", authStaff, controller.index);
router.post("/", authStaff, formData.array("files", 10), controller.create);
router.delete("/:id", authStaff, controller.delete);

module.exports = router;

