const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { getUsers, banUser, getPendingUsers, approveUser } = require('../controllers/userController');
const { getCertificate } = require('../controllers/certificateController');

router.get('/pending', protect, admin, getPendingUsers);
router.put('/:id/approve', protect, admin, approveUser);
router.get('/', protect, getUsers);
router.put('/:id/ban', protect, admin, banUser);
router.get('/:id/certificate', protect, getCertificate);

module.exports = router;
