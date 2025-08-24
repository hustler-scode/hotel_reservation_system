// models/Room.js - Room Model
const db = require('../config/db');

const Room = {
  getAll: () => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM rooms', (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  },
  getAvailable: () => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM rooms WHERE is_available = TRUE', (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM rooms WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  },
  updateAvailability: (id, isAvailable) => {
    return new Promise((resolve, reject) => {
      db.query('UPDATE rooms SET is_available = ? WHERE id = ?', [isAvailable, id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },
};

module.exports = Room;