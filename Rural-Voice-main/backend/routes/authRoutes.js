const express = require('express');
const router = express.Router();
const { authUser, registerUser, getUserProfile, updateUserProfile, authWithMobile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/login-mobile', authWithMobile);
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;
