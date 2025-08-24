// controllers/reservationController.js - Reservation Controllers
const Reservation = require('../models/Reservation');
const Room = require('../models/Room');

const createReservation = async (req, res) => {
  const { roomId, customerName, contactNumber, days } = req.body;
  const userId = req.user.id;

  if (days <= 0) {
    return res.status(400).json({ message: 'Invalid number of days' });
  }

  try {
    const room = await Room.findById(roomId);
    if (!room || !room.is_available) {
      return res.status(400).json({ message: 'Room not available' });
    }

    const totalCost = room.rate_per_day * days;

    const reservationId = await Reservation.create(userId, roomId, customerName || req.user.name, contactNumber, days, totalCost);

    await Room.updateAvailability(roomId, false);

    res.status(201).json({ message: 'Reservation created', reservationId, totalCost });
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

const getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.getAll();
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

const searchReservationsByName = async (req, res) => {
  const { name } = req.query;
  if (!name) {
    return res.status(400).json({ message: 'Name query parameter required' });
  }
  try {
    const reservations = await Reservation.searchByName(name);
    res.json(reservations);
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

const cancelReservation = async (req, res) => {
  const { id } = req.params;
  const userId = req.user.id;

  try {
    const reservation = await Reservation.findById(id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }
    if (reservation.user_id !== userId) {
      return res.status(403).json({ message: 'Unauthorized to cancel this reservation' });
    }

    await Reservation.deleteById(id);
    await Room.updateAvailability(reservation.room_id, true);

    res.json({ message: 'Reservation canceled' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

module.exports = { createReservation, getAllReservations, searchReservationsByName, cancelReservation };