const express = require('express');
const router = express.Router();
const productController = require('../controllers/products.controller.js');

router.get('/home', productController.getHome);

router.get('/category/:categoryId', productController.getByCategory);

router.get('/detail/:id', productController.getDetail);

router.get('/related/:id', productController.relatedProducts);

router.get('/search', productController.search);

router.get('/new', productController.getNewProducts);

router.get('/discount', productController.getDiscountProducts);

module.exports = router;
