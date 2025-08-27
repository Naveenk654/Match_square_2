const express = require('express');
const router = express.Router();
const { recommendations } = require('../controllers/recommendations.controller');

router.get('/', recommendations);

module.exports = router;