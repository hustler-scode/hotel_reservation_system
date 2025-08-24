// controllers/roomController.js - Room Controllers
const Room = require('../models/Room');

const getAllRooms = async (req, res) => {
  try {
    const rooms = await Room.getAll();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

const getAvailableRooms = async (req, res) => {
  try {
    const rooms = await Room.getAvailable();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Server error', err });
  }
};

module.exports = { getAllRooms, getAvailableRooms };