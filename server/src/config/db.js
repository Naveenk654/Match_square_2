const mongoose = require('mongoose');

async function connectToDatabase() {
	const uri = process.env.MONGODB_URI;

	// Debug log to confirm .env is loaded
	console.log("🔍 MONGODB_URI =", uri);

	if (!uri) {
		console.warn('⚠️  MONGODB_URI not set; skipping DB connection.');
		return;
	}
	try {
		await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
		console.log('✅ MongoDB connected');
	} catch (err) {
		console.error('❌ MongoDB connection error:', err.message);
	}
}

module.exports = { connectToDatabase };
