import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import mongoose from 'mongoose';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import connectDB from './config/db.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middleware/errors.js';
import { buildSitemapXml, getPageSeo } from './services/seo.js';
import { renderSeoTags } from '../shared/seo.js';

const app = express();
const configuredOrigins = process.env.CLIENT_URL?.split(',').map(origin => origin.trim()) || [];
const allowedOrigins = new Set(configuredOrigins);

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      imgSrc: ["'self'", 'data:', 'https://images.unsplash.com', 'https://upload.wikimedia.org', 'https://thumb.wikimedia.org'],
      connectSrc: ["'self'", 'https://en.wikipedia.org'],
    },
  },
}));
app.use(compression());
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.has(origin) || /^https?:\/\/(localhost|127\.0\.0\.1):517\d+$/.test(origin)) return callback(null, true);
    return callback(new Error('This origin is not allowed by CORS.'));
  },
  credentials: true,
}));
app.use((req, res, next) => {
  req.cookies = Object.fromEntries((req.headers.cookie || '')
    .split(';')
    .map(value => value.trim().split('=').map(decodeURIComponent))
    .filter(pair => pair.length === 2));
  next();
});
app.use(express.json({ limit: '32kb' }));

app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  database: mongoose.connection.readyState === 1 ? 'connected' : 'disabled',
}));

app.get('/sitemap.xml', async (req, res, next) => {
  try {
    let xml;
    try {
      xml = await readFile(path.join(frontendDist, 'sitemap.xml'), 'utf8');
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      xml = await buildSitemapXml();
    }
    res.type('application/xml').set('Cache-Control', 'public, max-age=300').send(xml);
  } catch (error) {
    next(error);
  }
});

// Let the frontend and health endpoint run without Atlas. Database-backed API
// routes fail quickly with a clear response instead of hanging on Mongoose.
app.use('/api', (req, res, next) => {
  if (mongoose.connection.readyState === 1) return next();
  return res.status(503).json({ message: 'Database is disabled. Set MONGODB_URI to enable this feature.' });
});
app.use('/api', routes);
const frontendDist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../frontend/dist');
let prerenderManifest = {};
try {
  prerenderManifest = JSON.parse(await readFile(path.join(frontendDist, 'prerender-manifest.json'), 'utf8'));
} catch {
  // Local API-only development and older builds continue to use the SPA fallback.
}

async function servePrerendered(req, res, next) {
  const relativePath = prerenderManifest[req.path];
  if (!relativePath) return next();
  const pagePath = path.resolve(frontendDist, relativePath);
  const prerenderRoot = path.resolve(frontendDist, 'prerendered') + path.sep;
  if (!pagePath.startsWith(prerenderRoot)) return next();
  try {
    const html = await readFile(pagePath, 'utf8');
    return res.type('html').set('Cache-Control', 'public, max-age=300').send(html);
  } catch (error) {
    if (error.code === 'ENOENT') return next();
    return next(error);
  }
}
app.get(['/', '/countries', '/countries/:id', '/privacy-policy', '/terms'], servePrerendered);
app.use(express.static(frontendDist));
app.get('*', async (req, res, next) => {
  if (req.path.startsWith('/api')) return next();
  try {
    const [indexHtml, seo] = await Promise.all([
      readFile(path.join(frontendDist, 'index.html'), 'utf8'),
      getPageSeo(req.path),
    ]);
    const headTags = renderSeoTags(seo);
    const html = indexHtml.replace(
      /<!-- MONDEVISA_SEO_START -->[\s\S]*?<!-- MONDEVISA_SEO_END -->/,
      () => `<!-- MONDEVISA_SEO_START -->${headTags}<!-- MONDEVISA_SEO_END -->`,
    );
    if (seo.noindex) res.set('X-Robots-Tag', 'noindex, nofollow');
    res.type('html').send(html);
  } catch (error) {
    next(error);
  }
});
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5002;
app.listen(port, '0.0.0.0', () => console.log(`MondeVisa server listening on port ${port}`));

if (process.env.MONGODB_URI) {
  connectDB().catch(error => console.error(`MongoDB unavailable: ${error.message}`));
} else {
  console.log('MongoDB disabled; frontend and API health check are available.');
}
