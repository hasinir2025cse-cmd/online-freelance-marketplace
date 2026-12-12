const express = require('express');
const router = express.Router();
const { Register, Login, getAllUsers } = require('../controllers/userControllers');
const { verifyToken, adminOnly } = require('../middlewares/authMiddleware');
const rateLimit = require('../middlewares/rateLimiter');

router.post('/register', rateLimit, Register);
router.post('/login', rateLimit, Login);
router.get('/', verifyToken, adminOnly, getAllUsers);

module.exports = router;
