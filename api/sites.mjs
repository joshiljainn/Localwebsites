import { readCSV } from '../generator.mjs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Get slug from query
    const { slug } = req.query;

    if (!slug) {
      // Return list of all generated sites
      const prospects = await readCSV(path.join(__dirname, '../prospects.csv'));
      return res.status(200).json({
        success: true,
        count: prospects.length,
        sites: prospects.map(p => ({
          slug: p.slug,
          business_name: p.business_name,
          city: p.city,
          state: p.state,
          url: `/${p.slug}/`
        }))
      });
    }

    // Return specific prospect info
    const prospects = await readCSV(path.join(__dirname, '../prospects.csv'));
    const prospect = prospects.find(p => p.slug === slug);

    if (!prospect) {
      return res.status(404).json({ error: 'Site not found' });
    }

    return res.status(200).json({
      success: true,
      site: {
        slug: prospect.slug,
        business_name: prospect.business_name,
        city: prospect.city,
        state: prospect.state,
        phone: prospect.phone,
        url: `/${prospect.slug}/`
      }
    });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
