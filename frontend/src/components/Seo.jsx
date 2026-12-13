import { useEffect } from 'react';
import { absoluteUrl, DEFAULT_OG_IMAGE } from '../../../shared/seo.js';

function updateContent(id, content) {
  const element = document.getElementById(id);
  if (element) element.setAttribute('content', content);
}

export default function Seo({ title, description, path, noindex = false, structuredData = null }) {
  useEffect(() => {
    const url = absoluteUrl(path);
    const titleElement = document.getElementById('seo-title');
    const canonicalElement = document.getElementById('seo-canonical');
    const structuredElement = document.getElementById('seo-structured-data');

    if (titleElement) titleElement.textContent = title;
    if (canonicalElement) canonicalElement.setAttribute('href', url);
    updateContent('seo-description', description);
    updateContent('seo-robots', noindex ? 'noindex, nofollow' : 'index, follow');
    updateContent('seo-og-title', title);
    updateContent('seo-og-description', description);
    updateContent('seo-og-url', url);
    updateContent('seo-og-image', DEFAULT_OG_IMAGE);
    updateContent('seo-twitter-title', title);
    updateContent('seo-twitter-description', description);
    updateContent('seo-twitter-image', DEFAULT_OG_IMAGE);
    if (structuredElement) {
      structuredElement.textContent = structuredData ? JSON.stringify(structuredData) : '';
    }
  }, [title, description, path, noindex, structuredData]);

  return null;
}
