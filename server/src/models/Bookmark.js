const mongoose = require('mongoose');

const bookmarkSchema = new mongoose.Schema(
	{
		user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
		fsqId: { type: String, index: true },
		source: { type: String, enum: ['foursquare', 'custom'], default: 'foursquare' },
		title: { type: String },
		notes: { type: String },
		tags: [{ type: String }],
		snapshot: {
			name: String,
			categories: [{ id: String, name: String }],
			location: {
				address: String,
				locality: String,
				region: String,
				country: String,
				lat: Number,
				lng: Number,
			},
			photoUrl: String,
		},
	},
	{ timestamps: true }
);

bookmarkSchema.index({ user: 1, fsqId: 1 }, { unique: true, partialFilterExpression: { fsqId: { $type: 'string' } } });

module.exports = {
	Bookmark: mongoose.model('Bookmark', bookmarkSchema),
};


