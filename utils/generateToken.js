const jwt = require('jsonwebtoken');

// require('dotenv').config();

function generateToken(userId, userEmail) {
  return jwt.sign({ userId, userEmail }, process.env.JWT_SECRET, {
    expiresIn: '7d', // el token expira en 7 días
  });
}

module.exports = generateToken;
