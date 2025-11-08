const { Router } = require('express');
const { register, login, profile } = require('../controllers/auth.controller');
const { authMiddleware } = require('../middleware/auth');

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', authMiddleware, profile);

module.exports = router;


