const { Bookmark } = require('../models/Bookmark');
const { fsq } = require('../lib/foursquare');

async function listBookmarks(req, res) {
	try {
		const items = await Bookmark.find({ user: req.userId }).sort({ createdAt: -1 });
		return res.json({ count: items.length, results: items });
	} catch (err) {
		return res.status(500).json({ error: 'Failed to load bookmarks' });
	}
}

async function addBookmark(req, res) {
	try {
		const { fsqId, title, notes, tags, snapshot } = req.body || {};
		if (!fsqId) return res.status(400).json({ error: 'fsqId is required' });

		let snap = snapshot && typeof snapshot === 'object' ? snapshot : null;
		if (!snap) {
			try {
				const p = (await fsq.get(`/places/${fsqId}`)).data;
				let photoUrl = null;
				try {
					const photos = (await fsq.get(`/places/${fsqId}/photos`, { params: { limit: 1 } })).data;
					if (Array.isArray(photos) && photos[0]?.prefix && photos[0]?.suffix) {
						photoUrl = `${photos[0].prefix}original${photos[0].suffix}`;
					}
				} catch (_) {}
				snap = {
					name: p?.name || null,
					categories: (p?.categories || []).map(c => ({ id: String(c.id), name: c.name })),
					location: {
						address: p?.location?.address || null,
						locality: p?.location?.locality || null,
						region: p?.location?.region || null,
						country: p?.location?.country || null,
						lat: p?.geocodes?.main?.latitude || null,
						lng: p?.geocodes?.main?.longitude || null,
					},
					photoUrl,
				};
			} catch (_) {}
		}

		const doc = await Bookmark.findOneAndUpdate(
			{ user: req.userId, fsqId },
			{ $set: { title: title || null, notes: notes || null, tags: tags || [], snapshot: snap || undefined } },
			{ upsert: true, new: true, setDefaultsOnInsert: true }
		);
		return res.status(201).json(doc);
	} catch (err) {
		if (err.code === 11000) return res.status(200).json({ ok: true });
		return res.status(500).json({ error: 'Failed to save bookmark' });
	}
}

async function removeBookmark(req, res) {
	try {
		const { fsqId } = req.params;
		if (!fsqId) return res.status(400).json({ error: 'fsqId is required' });
		await Bookmark.findOneAndDelete({ user: req.userId, fsqId });
		return res.json({ ok: true });
	} catch (err) {
		return res.status(500).json({ error: 'Failed to delete bookmark' });
	}
}

module.exports = { listBookmarks, addBookmark, removeBookmark };
