const express = require('express');
const router = express.Router();
const colorController = require('../controllers/colors.controller.js');

router.get('/all', colorController.allColors);

module.exports = router;
