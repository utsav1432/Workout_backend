const express = require('express');

// User Controller Functions
const { signupUser, loginUser } = require('../controllers/userController');

const router = express.Router();

// LogIn Route
router.post('/login', loginUser);

// SignIn Route
router.post('/signup', signupUser);

module.exports = router;