// models/User.js - User Model (using plain queries for simplicity)
const db = require('../config/db');
const bcrypt = require('bcryptjs');

const User = {
  create: (name, email, password) => {
    return new Promise((resolve, reject) => {
      bcrypt.hash(password, 10, (err, hash) => {
        if (err) reject(err);
        db.query(
          'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
          [name, email, hash],
          (err, result) => {
            if (err) reject(err);
            resolve(result.insertId);
          }
        );
      });
    });
  },
  findByEmail: (email) => {
    return new Promise((resolve, reject) => {
      db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
        if (err) reject(err);
        resolve(results[0]);
      });
    });
  },
};

module.exports = User;