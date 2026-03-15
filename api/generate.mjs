import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.join(__dirname, '..');

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = req.body;

    // Validate required fields
    const required = ['slug', 'business_name', 'city', 'state'];
    for (const field of required) {
      if (!body[field]) {
        return res.status(400).json({ error: `Missing required field: ${field}` });
      }
    }

    // Read template
    const templateName = body.template || 'solfinity';
    const templatePath = path.join(rootDir, 'templates', templateName, 'index.html');
    let template;

    try {
      template = await fs.readFile(templatePath, 'utf-8');
    } catch (error) {
      return res.status(404).json({ error: `Template "${templateName}" not found` });
    }

    // Default values
    const defaults = {
      business_name: body.business_name,
      city: body.city,
      state: body.state,
      primary_color: body.primary_color || '#F59E0B',
      secondary_color: body.secondary_color || '#1E293B',
      phone: body.phone || '(555) 123-4567',
      year_established: body.year_established || '2015',
      reviews_count: body.reviews_count || '500+',
      avg_savings: body.avg_savings || '1,847',
      year: new Date().getFullYear().toString()
    };

    // Calculate years in business
    const yearEstablished = parseInt(defaults.year_established);
    defaults.years_in_business = (new Date().getFullYear() - yearEstablished).toString();

    // Replace placeholders
    let html = template;
    for (const [key, value] of Object.entries(defaults)) {
      const regex = new RegExp(`{{${key}}}`, 'g');
      html = html.replace(regex, value);
    }

    // Write to dist folder
    const distPath = path.join(rootDir, 'dist', body.slug);
    await fs.mkdir(distPath, { recursive: true });

    const outputPath = path.join(distPath, 'index.html');
    await fs.writeFile(outputPath, html, 'utf-8');

    return res.status(200).json({
      success: true,
      message: 'Site generated successfully',
      site: {
        slug: body.slug,
        business_name: body.business_name,
        url: `/${body.slug}/`
      }
    });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error', details: error.message });
  }
}
