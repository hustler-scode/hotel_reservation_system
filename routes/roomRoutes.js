// routes/roomRoutes.js - Room Routes
const express = require('express');
const { getAllRooms, getAvailableRooms } = require('../controllers/roomController');
const authenticateJWT = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticateJWT, getAllRooms);
router.get('/available', authenticateJWT, getAvailableRooms);

module.exports = router;