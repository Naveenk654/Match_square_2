const axios = require('axios');

const baseURL = process.env.FOURSQUARE_BASE_URL || 'https://api.foursquare.com/v3';
const apiKey = process.env.FOURSQUARE_API_KEY || '';

const headers = { Accept: 'application/json' };
if (apiKey) headers.Authorization = apiKey; // Foursquare v3 expects raw key, not Bearer

const fsq = axios.create({ baseURL, headers, timeout: 10000 });

module.exports = { fsq };