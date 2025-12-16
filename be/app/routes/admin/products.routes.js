const express = require("express");
const formData = require("../../middlewares/formData");
const controller = require("../../controllers/admin/products.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

router.get("/all", controller.allProducts);

router.get("/", controller.index);
router.get("/:id", authStaff, controller.getById);

// upload ảnh sản phẩm field="Mau"
router.post("/", authStaff, formData.single("Mau"), controller.create);
router.put("/:id", authStaff, formData.single("Mau"), controller.update);

router.delete("/:id", authStaff, controller.delete);

module.exports = router;
