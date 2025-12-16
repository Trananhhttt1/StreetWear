const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categories.controller.js');

router.get('/all', categoryController.allCategories);

module.exports = router;
