import mongoose from 'mongoose';
import Country from '../models/Country.js';
import { destinations as localDestinations } from '../../frontend/src/data/destinations.js';
import {
  PUBLIC_STATIC_PATHS,
  SITE_URL,
  getCountrySeo,
  getStaticSeo,
} from '../../shared/seo.js';

function normalizePath(pathname) {
  if (pathname === '/') return '/';
  return pathname.replace(/\/+$/, '') || '/';
}

async function findPublicCountry(id) {
  if (mongoose.connection.readyState === 1) {
    const filter = mongoose.isValidObjectId(id)
      ? { _id: id, isActive: true }
      : { countryCode: id.toUpperCase(), isActive: true };
    const country = await Country.findOne(filter)
      .select('_id countryCode countryName description overview updatedAt')
      .lean();
    if (country) return country;
  }

  return localDestinations.find(country =>
    country.countryCode.toLowerCase() === id.toLowerCase() || country._id === id,
  ) || null;
}

export async function getPageSeo(pathname) {
  const path = normalizePath(pathname);
  const countryMatch = path.match(/^\/countries\/([^/]+)$/);
  if (countryMatch) {
    const id = decodeURIComponent(countryMatch[1]);
    const country = await findPublicCountry(id);
    if (country) {
      const canonicalPath = `/countries/${encodeURIComponent(country._id || country.countryCode)}`;
      return getCountrySeo(country, canonicalPath);
    }
    return getStaticSeo('/not-found');
  }
  return getStaticSeo(path);
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;',
  })[character]);
}

function sitemapEntry(path, lastmod) {
  const loc = `${SITE_URL}${path === '/' ? '/' : path}`;
  const date = lastmod ? `<lastmod>${new Date(lastmod).toISOString().slice(0, 10)}</lastmod>` : '';
  return `<url><loc>${escapeXml(loc)}</loc>${date}</url>`;
}

export async function buildSitemapXml() {
  const entries = PUBLIC_STATIC_PATHS.map(path => sitemapEntry(path));
  let countries = localDestinations;

  if (mongoose.connection.readyState === 1) {
    try {
      const records = await Country.find({ isActive: true })
        .select('_id countryCode updatedAt')
        .sort('countryName')
        .lean();
      const byCode = new Map(localDestinations.map(country => [country.countryCode, country]));
      records.forEach(country => byCode.set(country.countryCode, country));
      countries = [...byCode.values()];
    } catch (error) {
      console.warn(`Sitemap used the bundled public country list (${error.name || 'database error'}).`);
    }
  }

  countries.forEach(country => {
    const id = country._id || country.countryCode;
    entries.push(sitemapEntry(`/countries/${encodeURIComponent(id)}`, country.updatedAt));
  });

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('')}</urlset>`;
}
