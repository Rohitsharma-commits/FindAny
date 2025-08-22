const express = require('express');
const router = express.Router();
const gp = require('../services/googlePlaces');

router.get('/', async (req, res) => {
  try {
    const { lat, lng, q, category, location, radiusKm = 20, limit = 20 } = req.query;

    const limitNum = Math.min(Number(limit) || 20, 50);
    const radiusMeters = (Number(radiusKm) || 20) * 1000;
    const { type, keyword } = gp.buildGoogleParams({ category, term: q });

    let places = [];
    console.log(location)
    if (location) {
      // Prefer text search if location (city/state/country) is provided
      const query = `${q ? q + ' ' : ''}${category ? category + ' ' : ''}${location}`;
      places = await gp.textSearch({ query, limit: limitNum });
    } else if (lat && lng) {
      // Use nearby search when coordinates are provided
      places = await gp.nearbySearch({
        latitude: Number(lat),
        longitude: Number(lng),
        radiusMeters,
        type,
        keyword,
        limit: limitNum,
      });
    } else {
      return res.status(400).json({ ok: false, error: 'Provide either location or lat/lng' });
    }

    // Convert photo references into URLs
    const enriched = places.map((p) => {
      const photos = (p.photos || []).map((ph) => {
        if (ph.startsWith('photo_ref:')) {
          const ref = ph.replace('photo_ref:', '');
          return gp.photoUrl(ref, 800);
        }
        return ph;
      });
      return { ...p, photos };
    });

    res.json({ ok: true, count: enriched.length, data: enriched });
  } catch (e) {
    console.error('Search error', e?.response?.data || e.message);
    res.status(500).json({ ok: false, error: 'Search failed' });
  }
});

module.exports = router;


// const express = require('express');
// const axios = require('axios');
// const router = express.Router();

// const GOOGLE_API_KEY = 'AIzaSyCDi6loOYUz1fXzMJpqI_83UlcdPrp86Fg'; // put your key in .env


// router.get('/', async (req, res) => {
//   try {
//     console.log(req.query)
//     console.log('GOOGLE_API_KEY', GOOGLE_API_KEY);
//     const { lat, lng, q, category, radiusKm = 5, limit = 20 } = req.query;

//     if (!lat || !lng) {
//       return res.status(400).json({ ok: false, error: 'lat and lng are required' });
//     }

//     // Convert to meters
//     const radiusMeters = Math.min(Number(radiusKm) * 1000, 50000); // max 50km

//     // Prefer `q` (search query), else use category
//     const keyword = q || category || '';

//     const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusMeters}&keyword=${encodeURIComponent(
//       keyword
//     )}&key=${GOOGLE_API_KEY}`;

//     const { data } = await axios.get(url);
//     console.log(data)
//     // Limit results
//     const places = (data.results || []).slice(0, limit).map(p => ({
//       name: p.name,
//       address: p.vicinity,
//       rating: p.rating,
//       location: p.geometry.location,
//       place_id: p.place_id,
//     }));

//     return res.json({
//       ok: true,
//       count: places.length,
//       data: places,
//     });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ ok: false, error: 'Server error' });
//   }
// });

// module.exports = router;

