const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const profileController = require('../controllers/profileController');
const { validateProfile } = require('../middleware/validation');

// GET /api/profile - Get current user profile
router.get('/', auth, profileController.getProfile);

// PUT /api/profile - Update current user profile
router.put('/', auth, validateProfile, profileController.updateProfile);

module.exports = router;

