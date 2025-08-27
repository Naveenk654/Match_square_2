const bcrypt = require('bcryptjs');
const { User } = require('../models/User');
const { signToken } = require('../utils/jwt');

function sanitizeUser(user) {
return {
id: user._id,
name: user.name,
email: user.email,
role: user.role || null,
entrepreneurType: user.entrepreneurType || null,
profile: user.profile || {},
createdAt: user.createdAt,
updatedAt: user.updatedAt,
};
}

async function signup(req, res) {
try {
const { name, email, password } = req.body || {};
if (!name || !email || !password) {
return res.status(400).json({ error: 'name, email, password are required' });
}
const existing = await User.findOne({ email: email.toLowerCase() });
if (existing) {
return res.status(409).json({ error: 'Email already registered' });
}
const passwordHash = await bcrypt.hash(password, 10);
const user = await User.create({
name,
email: email.toLowerCase(),
passwordHash,
});
const token = signToken(user._id.toString());
return res.status(201).json({ token, user: sanitizeUser(user) });
} catch (err) {
return res.status(500).json({ error: 'Signup failed' });
}
}

async function login(req, res) {
try {
const { email, password } = req.body || {};
if (!email || !password) {
return res.status(400).json({ error: 'email and password are required' });
}
const user = await User.findOne({ email: email.toLowerCase() });
if (!user) {
return res.status(401).json({ error: 'Invalid credentials' });
}
const ok = await bcrypt.compare(password, user.passwordHash);
if (!ok) {
return res.status(401).json({ error: 'Invalid credentials' });
}
const token = signToken(user._id.toString());
return res.json({ token, user: sanitizeUser(user) });
} catch (err) {
return res.status(500).json({ error: 'Login failed' });
}
}

async function me(req, res) {
try {
const user = await User.findById(req.userId);
if (!user) return res.status(404).json({ error: 'User not found' });
return res.json({ user: sanitizeUser(user) });
} catch (err) {
return res.status(500).json({ error: 'Failed to load profile' });
}
}

async function updateMe(req, res) {
try {
const { name, profile } = req.body || {};
const update = {};
if (typeof name === 'string' && name.trim()) update.name = name.trim();
if (profile && typeof profile === 'object') update.profile = profile;
const user = await User.findByIdAndUpdate(req.userId, { $set: update }, { new: true });
if (!user) return res.status(404).json({ error: 'User not found' });
return res.json({ user: sanitizeUser(user) });
} catch (err) {
return res.status(500).json({ error: 'Failed to update profile' });
}
}

module.exports = { signup, login, me, updateMe };