const fs = require('fs');
const path = require('path');

const CLOUD_NAME = 'opnul5cj';
const UPLOAD_PRESET = 'daffa_unsigned';
const UPLOAD_URL = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`;

const assetsToUpload = [
  {
    public_id: 'daffa/images/hero/hero_poster',
    sourceUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=2400&q=90',
    category: 'Hero / Posters',
    name: 'Hero Oceanic Diver Poster'
  },
  {
    public_id: 'daffa/images/destinations/aswan_nile',
    sourceUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=90',
    category: 'Destinations',
    name: 'Aswan Nile Felucca & Riverbank'
  },
  {
    public_id: 'daffa/images/destinations/luxor_temple',
    sourceUrl: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1600&q=90',
    category: 'Destinations',
    name: 'Luxor Ancient Temple Waters'
  },
  {
    public_id: 'daffa/images/destinations/hurghada_beach',
    sourceUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2400&q=90',
    category: 'Destinations / CTA',
    name: 'Hurghada Red Sea Turquoise Shoreline'
  },
  {
    public_id: 'daffa/images/destinations/sharm_redsea',
    sourceUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=90',
    category: 'Destinations',
    name: 'Sharm El Sheikh Red Sea Coral Depths'
  },
  {
    public_id: 'daffa/images/destinations/dahab_lagoon',
    sourceUrl: 'https://images.unsplash.com/photo-1510525009512-ad7fc13eefab?auto=format&fit=crop&w=1600&q=90',
    category: 'Destinations',
    name: 'Dahab Blue Lagoon & Desert Coast'
  },
  {
    public_id: 'daffa/images/destinations/cairo_nile',
    sourceUrl: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1600&q=90',
    category: 'Destinations',
    name: 'Cairo Night Nile Skyline'
  },
  {
    public_id: 'daffa/images/fleet/majesty_cruiser',
    sourceUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1600&q=90',
    category: 'Fleet',
    name: 'Majesty Luxury Yacht Cruiser'
  },
  {
    public_id: 'daffa/images/fleet/speedboat_hurghada',
    sourceUrl: 'https://images.unsplash.com/photo-1559827291-72ee739d0d9a?auto=format&fit=crop&w=1600&q=90',
    category: 'Fleet / Water Sports',
    name: 'Speedboat & Watersports'
  },
  {
    public_id: 'daffa/images/activities/scuba_coral',
    sourceUrl: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?auto=format&fit=crop&w=1600&q=90',
    category: 'Activities',
    name: 'Scuba Diving & Coral Reef'
  },
  {
    public_id: 'daffa/images/activities/kite_surfing',
    sourceUrl: 'https://images.unsplash.com/photo-1559310589-2673bfe16970?auto=format&fit=crop&w=1600&q=90',
    category: 'Activities',
    name: 'Kite Surfing Coastal Waves'
  },
  {
    public_id: 'daffa/images/activities/sunset_cruise',
    sourceUrl: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=90',
    category: 'Activities',
    name: 'Serene Nile Sunset Cruise'
  },
  {
    public_id: 'daffa/images/team/sarah_mansour',
    sourceUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=90',
    category: 'Team',
    name: 'Sarah Mansour Portrait'
  },
  {
    public_id: 'daffa/images/team/tarek_nour',
    sourceUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=90',
    category: 'Team',
    name: 'Capt. Tarek Nour Portrait'
  },
  {
    public_id: 'daffa/images/team/ahmed_zaher',
    sourceUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=90',
    category: 'Team',
    name: 'Ahmed Zaher Portrait'
  },
  {
    public_id: 'daffa/images/team/mona_elshennawy',
    sourceUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=90',
    category: 'Team',
    name: 'Mona El-Shennawy Portrait'
  }
];

async function uploadAsset(asset) {
  console.log(`Uploading ${asset.name} (${asset.public_id})...`);
  try {
    const res = await fetch(UPLOAD_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        file: asset.sourceUrl,
        upload_preset: UPLOAD_PRESET,
        public_id: asset.public_id
      })
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error?.message || 'Failed upload');
    }
    console.log(`✓ SUCCESS: ${asset.public_id} -> ${data.secure_url}`);
    return {
      ...asset,
      status: 'Verified',
      secure_url: data.secure_url,
      format: data.format,
      bytes: data.bytes,
      width: data.width,
      height: data.height
    };
  } catch (err) {
    console.error(`✗ FAILED: ${asset.public_id}:`, err.message);
    return {
      ...asset,
      status: 'Failed: ' + err.message
    };
  }
}

async function run() {
  console.log(`Starting migration of ${assetsToUpload.length} photography assets...`);
  const results = [];
  for (const asset of assetsToUpload) {
    const res = await uploadAsset(asset);
    results.push(res);
    // 200ms pause to avoid rate limit
    await new Promise(r => setTimeout(r, 200));
  }

  fs.writeFileSync(
    path.resolve('daffa/scripts/migration-results.json'),
    JSON.stringify(results, null, 2)
  );
  console.log('\nMigration run completed. Results written to scripts/migration-results.json');
}

run();
