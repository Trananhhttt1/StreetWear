const express = require("express");
const formData = require("../middlewares/formData");
const AuthController = require("../controllers/auth.controller");
const authJWT = require("../middlewares/authJWT");

const router = express.Router();

// chỉ form-data (không file)
router.post("/register", formData.none, AuthController.register);
router.post("/login", formData.none, AuthController.login);
router.get("/profile", authJWT, AuthController.profile);
router.put("/profile", formData.none, authJWT, AuthController.updateProfile);
router.put("/change-password", formData.none, authJWT, AuthController.changePassword);

module.exports = router;
