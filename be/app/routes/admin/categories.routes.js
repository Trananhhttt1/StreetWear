const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/categories.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

router.get("/all", formData.none, controller.allCategories);
router.get("/", formData.none, controller.index);
router.get("/:id", authStaff, controller.getById);
router.post("/", formData.none, authStaff, controller.create);
router.put("/:id", formData.none, authStaff, controller.update);
router.delete("/:id", authStaff, controller.delete);

module.exports = router;
