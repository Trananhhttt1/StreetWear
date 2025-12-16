const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/colors.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

router.get("/all", formData.none, controller.allColors);

router.get("/", controller.index);
router.get("/:id", authStaff, controller.getById);
router.post("/", authStaff, formData.single("HinhAnh"), controller.create);
router.put("/:id", authStaff, formData.single("HinhAnh"), controller.update);
router.delete("/:id", authStaff, controller.delete);

module.exports = router;
