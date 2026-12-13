import mongoose from 'mongoose';
import Country from '../models/Country.js';

export const PUBLIC_COUNTRY_FIELDS = '_id countryCode countryName region flag image description overview';

/** A single source of truth for generated country pages and sitemap routes. */
export async function loadActivePublicCountries() {
  if (mongoose.connection.readyState !== 1) {
    throw new Error('MongoDB must be connected to generate public destination pages.');
  }

  const records = await Country.find({ isActive: true })
    .select(PUBLIC_COUNTRY_FIELDS)
    .sort('countryName')
    .lean();

  if (records.length === 0) {
    throw new Error('MongoDB returned no active countries; refusing to generate an incomplete public site.');
  }

  return records.map(record => ({ ...record, _id: String(record._id) }));
}
