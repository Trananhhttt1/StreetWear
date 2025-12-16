const express = require('express');
const router = express.Router();
const sizes = require('../controllers/sizes.controller.js');

router.get('/all', sizes.allSizes);

module.exports = router;
