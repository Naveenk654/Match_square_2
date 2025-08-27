// Simple in-memory TTL cache
const store = new Map();

function set(key, value, ttlMs) {
const expiresAt = Date.now() + ttlMs;
store.set(key, { value, expiresAt });
}

function get(key) {
const hit = store.get(key);
if (!hit) return undefined;
if (Date.now() > hit.expiresAt) {
store.delete(key);
return undefined;
}
return hit.value;
}

module.exports = { set, get };