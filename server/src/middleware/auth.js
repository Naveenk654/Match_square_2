const { verifyToken } = require('../utils/jwt');

module.exports = function auth(req, res, next) {
const authHeader = req.headers.authorization || '';
if (!authHeader.startsWith('Bearer ')) {
return res.status(401).json({ error: 'Unauthorized' });
}
const token = authHeader.slice(7);
try {
const payload = verifyToken(token);
req.userId = payload.sub;
return next();
} catch (e) {
return res.status(401).json({ error: 'Invalid token' });
}
};