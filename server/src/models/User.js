const mongoose = require('mongoose');

const ROLES = {
	PROPERTY_OWNER: 'PROPERTY_OWNER',
	FRANCHISE_SEEKER: 'FRANCHISE_SEEKER',
	ENTREPRENEUR: 'ENTREPRENEUR',
};

const ENTREPRENEUR_TYPES = {
	CAPITAL: 'capital',
	BUSINESS: 'business',
};

const userSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: { type: String, required: true, unique: true, lowercase: true }, // ✅ keep only this
		passwordHash: { type: String, required: true },
		role: { type: String, enum: Object.values(ROLES) },
		entrepreneurType: { type: String, enum: Object.values(ENTREPRENEUR_TYPES) },
		bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Bookmark' }],
		profile: {
			capitalBudget: { type: Number },
			preferredCategories: [{ type: String }],
			locationsOfInterest: [{ type: String }],
		},
	},
	{ timestamps: true }
);



module.exports = {
	User: mongoose.model('User', userSchema),
	ROLES,
	ENTREPRENEUR_TYPES,
};
