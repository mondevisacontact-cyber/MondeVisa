const PUBLIC_RENDERED_FIELDS = [
  'countryCode',
  'countryName',
  'region',
  'flag',
  'image',
  'description',
  'overview',
];

const isPublic = country => country?.isActive === true;

export function shouldRegenerateAfterCountryCreate(country) {
  return isPublic(country);
}

export function shouldRegenerateAfterCountryDelete(country) {
  return isPublic(country);
}

/**
 * Public pages and the sitemap include active countries only. If both snapshots
 * are inactive, edits cannot change public output. For active records, compare
 * only fields used by public rendering, related-country links, or country SEO.
 */
export function didPublicCountryChange(before, after) {
  if (!before || !after) return false;

  const wasPublic = isPublic(before);
  const isPublicAfter = isPublic(after);
  if (wasPublic !== isPublicAfter) return true;
  if (!wasPublic) return false;

  return PUBLIC_RENDERED_FIELDS.some(field => !Object.is(before[field] ?? null, after[field] ?? null));
}
