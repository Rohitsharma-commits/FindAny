const axios = require('axios');
const PLACES_BASE = 'https://maps.googleapis.com/maps/api/place';
function buildGoogleParams({ category, term }) {
  const mapping = { 'Food': { type: 'restaurant', keyword: term || 'Indian' }, 'Sweets': { type: 'bakery', keyword: term || 'mithai' }, 'Restaurant': { type: 'restaurant', keyword: term }, 'Groceries': { type: 'grocery_or_supermarket', keyword: term }, 'Clothing': { type: 'clothing_store', keyword: term || 'saree' }, 'Jewelry': { type: 'jewelry_store', keyword: term || 'jewellery' }, 'Tailor': { type: 'clothing_store', keyword: term || 'tailor' }, 'Boutique': { type: 'clothing_store', keyword: term }, 'Wedding-Decor': { type: 'home_goods_store', keyword: term || 'wedding decor' }, 'Wedding-Photographer': { type: 'photographer', keyword: term || 'wedding photographer' }, 'Wedding-Mehendi': { type: 'beauty_salon', keyword: term || 'mehndi' }, 'Wedding-DJ': { type: 'night_club', keyword: term || 'dj' }, 'Wedding-Venue': { type: 'event_venue', keyword: term || 'wedding venue' }, 'Puja-Items': { type: 'store', keyword: term || 'puja items' }, 'Temple': { type: 'place_of_worship', keyword: term || 'temple' }, 'Event-Organizer': { type: 'point_of_interest', keyword: term || 'event planner' } };
  return mapping[category] || { type: undefined, keyword: term };
}
function normalizePlace(p) {
  const loc = p.geometry && p.geometry.location ? { type: 'Point', coordinates: [p.geometry.location.lng, p.geometry.location.lat] } : undefined;
  return { provider: 'google_places', id: p.place_id, name: p.name, description: p.formatted_address || p.vicinity || '', categories: p.types || [], address: p.formatted_address || (p.vicinity || ''), phone: p.formatted_phone_number || p.formatted_phone_number || '', website: p.website || '', photos: (p.photos || []).map(ph => ph.photo_reference ? `photo_ref:${ph.photo_reference}` : undefined).filter(Boolean), rating: p.rating, user_ratings_total: p.user_ratings_total, price_level: p.price_level, location: loc };
}
async function nearbySearch({ latitude, longitude, radiusMeters = 20000, type, keyword, limit = 20 }) {
  const params = { key: process.env.GOOGLE_PLACES_API_KEY, location: `${latitude},${longitude}`, radius: Math.min(radiusMeters, 40000), keyword, type };
  const qs = Object.entries(params).filter(([_, v]) => v !== undefined).map(([k,v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  const url = `${PLACES_BASE}/nearbysearch/json?${qs}`;
  const res = await axios.get(url);
  const results = (res.data.results || []).slice(0, limit);
  return results.map(normalizePlace);
}
async function textSearch({ query, limit = 20 }) {
  const params = { key: process.env.GOOGLE_PLACES_API_KEY, query };
  const qs = Object.entries(params).map(([k,v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  const url = `${PLACES_BASE}/textsearch/json?${qs}`;
  const res = await axios.get(url);
  const results = (res.data.results || []).slice(0, limit);
  return results.map(normalizePlace);
}
function photoUrl(photo_reference, maxwidth = 800) {
  if (!photo_reference) return null;
  return `${PLACES_BASE}/photo?maxwidth=${maxwidth}&photoreference=${photo_reference}&key=${process.env.GOOGLE_PLACES_API_KEY}`;
}
module.exports = { nearbySearch, textSearch, buildGoogleParams, photoUrl };
