const express = require("express");
const formData = require("../middlewares/formData");
const controller = require("../controllers/address.controller");
const authJWT = require("../middlewares/authJWT");

const router = express.Router();

router.put("/default/:id", authJWT, controller.setDefault);

router.get("/", formData.none, authJWT, controller.index);
router.post("/", formData.none, authJWT, controller.create);
router.delete("/:id", authJWT, controller.delete);

module.exports = router;
