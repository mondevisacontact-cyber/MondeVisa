import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'vite';
import { getCountrySeo, getStaticSeo, PUBLIC_STATIC_PATHS, SITE_URL, renderSeoTags } from '../../shared/seo.js';
import { buildSitemapXml } from '../../backend/services/seo.js';
import { loadActivePublicCountries } from '../../backend/services/publicCountries.js';
import connectDB from '../../backend/config/db.js';

const frontendRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const backendRoot = path.resolve(frontendRoot, '../backend');
const distRoot = path.join(frontendRoot, 'dist');
const prerenderRoot = path.join(distRoot, 'prerendered');
const requireBackend = createRequire(path.join(backendRoot, 'package.json'));
const mongoose = requireBackend('mongoose');

if (!process.env.MONGODB_URI) {
  requireBackend('dotenv').config({ path: path.join(backendRoot, '.env') });
}

function outputPathFor(route) {
  if (route === '/') return 'index.html';
  if (route === '/countries') return 'countries/index.html';
  if (route.startsWith('/countries/')) return `countries/${route.slice('/countries/'.length)}.html`;
  return `${route.slice(1)}.html`;
}

function escapeJsonForHtml(value) {
  return JSON.stringify(value).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

async function main() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is required for prerendering. Set the existing Render service variable or backend/.env.');
  }

  let vite;
  try {
    try {
      await connectDB({ serverSelectionTimeoutMS: 15000 });
    } catch {
      throw new Error('MongoDB connection failed. Check the configured MONGODB_URI and Atlas outbound IP allowlist; connection details are omitted from logs.');
    }
    console.info('Connected to MongoDB for prerendering.');

    const countries = await loadActivePublicCountries();
    const byCode = new Map(countries.map(country => [country.countryCode, country]));
    const listingCountries = countries.map(country => country.countryCode === 'EG'
      ? { ...country, image: 'https://images.unsplash.com/photo-1570026517541-258404ea3bfc?auto=format&fit=crop&fm=jpg&q=85&w=1600' }
      : country);

    const template = await readFile(path.join(distRoot, 'index.html'), 'utf8');
    vite = await createServer({
      root: frontendRoot,
      configFile: false,
      appType: 'custom',
      logLevel: 'error',
      server: { middlewareMode: true },
    });
    const { render } = await vite.ssrLoadModule('/src/entry-server.jsx');

    const routes = [
      ...PUBLIC_STATIC_PATHS.map(pathname => ({ pathname, seo: getStaticSeo(pathname), initialData: pathname === '/countries' ? { countries: listingCountries } : {} })),
      ...countries.map(country => {
        const pathname = `/countries/${encodeURIComponent(country._id)}`;
        return {
          pathname,
          seo: getCountrySeo(country, pathname),
          initialData: { country: byCode.get(country.countryCode), countries: listingCountries },
        };
      }),
    ];
    const seen = new Set();
    const manifest = {};

    await mkdir(prerenderRoot, { recursive: true });
    for (const route of routes) {
      if (seen.has(route.pathname)) throw new Error(`Duplicate prerender route: ${route.pathname}`);
      seen.add(route.pathname);
      const markup = render(route.pathname, route.initialData);
      if (!markup.trim()) throw new Error(`Prerender produced empty page content for ${route.pathname}`);

      let html = template.replace(/<!-- MONDEVISA_SEO_START -->[\s\S]*?<!-- MONDEVISA_SEO_END -->/,
        `<!-- MONDEVISA_SEO_START -->${renderSeoTags(route.seo)}<!-- MONDEVISA_SEO_END -->`);
      html = html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
      const bootstrap = `<script id="mondevisa-prerender-data" type="application/json">${escapeJsonForHtml(route.initialData)}</script>`;
      html = html.replace('</body>', `${bootstrap}</body>`);

      const relativePath = path.join('prerendered', outputPathFor(route.pathname));
      const destination = path.join(distRoot, relativePath);
      await mkdir(path.dirname(destination), { recursive: true });
      await writeFile(destination, html, 'utf8');
      manifest[route.pathname] = relativePath.replaceAll(path.sep, '/');
    }

    await writeFile(path.join(distRoot, 'prerender-manifest.json'), JSON.stringify(manifest), 'utf8');
    await writeFile(path.join(distRoot, 'sitemap.xml'), await buildSitemapXml(countries), 'utf8');

    const expected = PUBLIC_STATIC_PATHS.length + countries.length;
    if (Object.keys(manifest).length !== expected) throw new Error(`Expected ${expected} public routes, generated ${Object.keys(manifest).length}.`);
    console.info(`Prerendered ${PUBLIC_STATIC_PATHS.length} static pages and ${countries.length} active country pages.`);
    console.info(`Generated ${SITE_URL} sitemap with ${expected} public URLs.`);
  } finally {
    await vite?.close();
    await mongoose.disconnect();
  }
}

main().catch(error => {
  console.error(`Public prerender build failed: ${error.message}`);
  process.exitCode = 1;
});
