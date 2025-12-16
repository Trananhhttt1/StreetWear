const express = require("express");
const formData = require("../../middlewares/formData");
const AuthController = require("../../controllers/admin/auth.controller");
const authStaff = require("../../middlewares/authStaff");

const router = express.Router();

// chỉ form-data (không file)
router.post("/login", formData.none, AuthController.login);
router.get("/profile", authStaff, AuthController.profile);
router.put("/profile", formData.none, authStaff, AuthController.updateProfile);
router.put("/change-password", formData.none, authStaff, AuthController.changePassword);

module.exports = router;
