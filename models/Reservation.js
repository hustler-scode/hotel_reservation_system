// models/Reservation.js - Reservation Model
const db = require('../config/db');

const Reservation = {
  create: (userId, roomId, customerName, contactNumber, days, totalCost) => {
    return new Promise((resolve, reject) => {
      db.query(
        'INSERT INTO reservations (user_id, room_id, customer_name, contact_number, booking_duration_days, total_cost) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, roomId, customerName, contactNumber, days, totalCost],
        (err, result) => {
          if (err) reject(err);
          resolve(result.insertId);
        }
      );
    });
  },
  getAll: () => {
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT r.id, ro.number AS room_number, r.customer_name, r.booking_duration_days FROM reservations r JOIN rooms ro ON r.room_id = ro.id',
        (err, results) => {
          if (err) reject(err);
          resolve(results);
        }
      );
    });
  },
  searchByName: (name) => {
    return new Promise((resolve, reject) => {
      db.query(
        'SELECT r.id, ro.number AS room_number, r.customer_name, r.contact_number, r.booking_duration_days, r.total_cost FROM reservations r JOIN rooms ro ON r.room_id = ro.id WHERE r.customer_name LIKE ?',
        [`%${name}%`],
        (err, results) => {
          if (err) reject(err);
          resolve(results);
        }
      );
    });
  },
  findById: (id) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM reservations WHERE id = ?', [id], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  },
  deleteById: (id) => {
    return new Promise((resolve, reject) => {
      db.query('DELETE FROM reservations WHERE id = ?', [id], (err, result) => {
        if (err) reject(err);
        resolve(result);
      });
    });
  },
  getByUserId: (userId) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM reservations WHERE user_id = ?', [userId], (err, results) => {
        if (err) reject(err);
        resolve(results);
      });
    });
  },
};

module.exports = Reservation;