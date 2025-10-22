const fs = require('fs');
const path = require('path');

// Import tools data
const { tools } = require('../data/tools');

const DOMAIN = 'https://gosmartly.com';

// Static pages
const staticPages = [
  '',
  '/tools',
  '/blog',
  '/about',
  '/contact',
];

// Generate sitemap XML
function generateSitemap() {
  // Start XML
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

  // Add static pages
  staticPages.forEach((page) => {
    const url = `${DOMAIN}${page}`;
    const lastmod = new Date().toISOString().split('T')[0];
    const priority = page === '' ? '1.0' : '0.8';

    xml += '  <url>\n';
    xml += `    <loc>${url}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += `    <priority>${priority}</priority>\n`;
    xml += '  </url>\n';
  });

  // Add tool pages
  tools.forEach((tool) => {
    const url = `${DOMAIN}/tools/${tool.slug}`;
    const lastmod = new Date().toISOString().split('T')[0];

    xml += '  <url>\n';
    xml += `    <loc>${url}</loc>\n`;
    xml += `    <lastmod>${lastmod}</lastmod>\n`;
    xml += '    <priority>0.7</priority>\n';
    xml += '  </url>\n';
  });

  // Close XML
  xml += '</urlset>';

  return xml;
}

// Write sitemap to file
function writeSitemap() {
  const sitemapPath = path.join(__dirname, '../public/sitemap.xml');
  const sitemap = generateSitemap();

  fs.writeFileSync(sitemapPath, sitemap, 'utf-8');
  console.log(`✓ Sitemap generated successfully at ${sitemapPath}`);
}

// Run the script
writeSitemap();

