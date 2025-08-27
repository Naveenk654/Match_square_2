const { fsq } = require('../lib/foursquare');
const cache = require('../lib/cache');

function mapPlaceSummary(p) {
return {
id: p.fsq_id,
name: p.name,
categories: (p.categories || []).map((c) => ({ id: String(c.id), name: c.name })),
location: {
address: p.location?.address || null,
locality: p.location?.locality || null,
region: p.location?.region || null,
country: p.location?.country || null,
lat: p.geocodes?.main?.latitude || null,
lng: p.geocodes?.main?.longitude || null,
},
distance: p.distance || null,
};
}

function normalizeRole(role) {
if (!role) return null;
const r = String(role).toUpperCase();
if (r.includes('PROPERTY')) return 'PROPERTY_OWNER';
if (r.includes('FRANCHISE')) return 'FRANCHISE_SEEKER';
if (r.includes('ENTREPRENEUR')) return 'ENTREPRENEUR';
return null;
}

function roleKeywords(role, type) {
switch (role) {
case 'PROPERTY_OWNER':
return ['grocery', 'pharmacy', 'cafe', 'salon', 'clinic'];
case 'FRANCHISE_SEEKER':
return ['franchise restaurant', 'franchise cafe', 'fitness', 'education'];
case 'ENTREPRENEUR':
if ((type || '').toLowerCase() === 'capital') {
return ['restaurant', 'cafe', 'gym', 'bar'];
}
return ['coworking', 'consulting', 'education', 'studio'];
default:
return ['business'];
}
}

async function searchOnce({ query, near, ll, limit }) {
const params = { query, limit: Math.min(limit || 10, 25) };
if (ll) params.ll = ll;
if (near) params.near = near;
const res = await fsq.get('/places/search', { params });
return Array.isArray(res.data?.results) ? res.data.results : [];
}

async function recommendations(req, res, next) {
try {
if (!process.env.FOURSQUARE_API_KEY) {
return res.status(500).json({ error: 'FOURSQUARE_API_KEY missing in server/.env' });
}
const role = normalizeRole(req.query.role);
const type = (req.query.type || '').toLowerCase();
const near = req.query.near;
const ll = req.query.ll;
if (!near && !ll) {
return res.status(400).json({ error: 'Provide near (e.g., Delhi) or ll (lat,lng)' });
}
const keywords = roleKeywords(role, type);
const limitPer = 10;
const keyBase = JSON.stringify({ role, type, near, ll });
const cached = cache.get(keyBase);
if (cached) return res.json(cached);

const all = [];
for (const kw of keywords) {
try {
const results = await searchOnce({ query: kw, near, ll, limit: limitPer });
all.push(...results);
} catch (e) {
// continue on individual failure
}
}
const seen = new Set();
const deduped = [];
for (const p of all) {
if (!p?.fsq_id || seen.has(p.fsq_id)) continue;
seen.add(p.fsq_id);
deduped.push(mapPlaceSummary(p));
}
const payload = { count: deduped.length, role, type, results: deduped };
cache.set(keyBase, payload, 60 * 1000);
return res.json(payload);
} catch (err) {
next(err);
}
}

module.exports = { recommendations };