// routes/reservationRoutes.js - Reservation Routes
const express = require('express');
const { createReservation, getAllReservations, searchReservationsByName, cancelReservation } = require('../controllers/reservationController');
const authenticateJWT = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticateJWT, createReservation);
router.get('/', authenticateJWT, getAllReservations);
router.get('/search', authenticateJWT, searchReservationsByName);
router.delete('/:id', authenticateJWT, cancelReservation);

module.exports = router;