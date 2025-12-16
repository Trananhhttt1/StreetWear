const express = require('express');
const router = express.Router();
const controller = require('../controllers/chats.controller.js');

router.get('/', controller.chat);

module.exports = router;
