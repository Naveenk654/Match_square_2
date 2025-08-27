const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'dev-secret';
const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

function signToken(userId) {
return jwt.sign({ sub: userId }, secret, { expiresIn });
}

function verifyToken(token) {
return jwt.verify(token, secret);
}

module.exports = { signToken, verifyToken };