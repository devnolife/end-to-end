const jwt = require('jsonwebtoken');
const crypto = require('crypto');

function generateUserSecret() {
  // 48 bytes -> 96 hex chars
  return crypto.randomBytes(48).toString('hex');
}

function signAccessToken(userId, userSecret, expiresIn = process.env.JWT_EXPIRES_IN || '1h') {
  return jwt.sign(
    { sub: String(userId) },
    userSecret,
    { expiresIn, issuer: 'auth-jwt' }
  );
}

function decodeToken(token) {
  return jwt.decode(token);
}

function verifyAccessToken(token, userSecret) {
  return jwt.verify(token, userSecret);
}

module.exports = {
  generateUserSecret,
  signAccessToken,
  decodeToken,
  verifyAccessToken,
};


