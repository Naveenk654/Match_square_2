// routes/auth.routes.js
const express = require('express');
const { signup, login, me, updateMe } = require('../controllers/auth.controller');
const auth = require('../middleware/auth');

const router = express.Router();

// Register/Signup routes (both supported)
router.post('/register', signup);
router.post('/signup', signup);

// Login route
router.post('/login', login);

// Get current user (protected)
router.get('/me', auth, me);

// Update current user (protected)
router.patch('/me', auth, updateMe);

module.exports = router;
