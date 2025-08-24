// config/db.js - Database connection
const mysql = require('mysql2');

const db = mysql.createConnection({ 
host: 'localhost',
user: 'root',
password: '1Q2w3e567K@16',
  database: 'hotel_system',
});

module.exports = db;