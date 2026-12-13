import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe2, Search, ShieldCheck } from 'lucide-react';
import api from '../services/api';
import { destinations as localDestinations } from '../data/destinations';
import { getCountryHighlight } from '../data/countryHighlights';
import { getCountryEditorial } from '../../../shared/countrySeoContent.js';
import Seo from '../components/Seo';
import { getCountrySeo, getStaticSeo } from '../../../shared/seo.js';

const placeImageCache = new Map();
const normalizeTitle = title => title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

async function getPlaceImages(places, countryName, countryCode, signal, onImages) {
  const cached = placeImageCache.get(countryCode);
  if (cached) return cached;
  const titles = places.map(place => place.wikiTitle || place.name);
  const params = new URLSearchParams({
    action: 'query', titles: titles.join('|'), prop: 'pageimages', redirects: '1',
    piprop: 'thumbnail', pithumbsize: '900', format: 'json', origin: '*',
  });
  const response = await fetch(`https://en.wikipedia.org/w/api.php?${params}`, { signal });
  if (!response.ok) throw new Error('Place photos could not be loaded');
  const data = await response.json();
  const pages = Object.values(data.query?.pages || {});
  const pagesByTitle = new Map(pages.map(page => [normalizeTitle(page.title), page]));
  const aliases = new Map();
  [...(data.query?.normalized || []), ...(data.query?.redirects || [])].forEach(({ from, to }) => {
    aliases.set(normalizeTitle(from), normalizeTitle(to));
  });
  const result = Object.fromEntries(places.map((place, index) => {
    let title = normalizeTitle(titles[index]);
    const seen = new Set();
    while (aliases.has(title) && !seen.has(title)) { seen.add(title); title = aliases.get(title); }
    return [place.name, pagesByTitle.get(title)?.thumbnail?.source || ''];
  }));
  onImages?.({ ...result });
  placeImageCache.set(countryCode, result);

  // Search only names that did not resolve exactly, so their cards can still get a matching photo.
  await Promise.all(places.filter(place => !result[place.name]).map(async place => {
    try {
      const query = new URLSearchParams({ action: 'query', generator: 'search', gsrsearch: `"${place.name}" ${countryName}`, gsrnamespace: '0', gsrlimit: '5', prop: 'pageimages', piprop: 'thumbnail', pithumbsize: '900', format: 'json', origin: '*' });
      const fallbackResponse = await fetch(`https://en.wikipedia.org/w/api.php?${query}`, { signal });
      if (!fallbackResponse.ok) return;
      const fallbackData = await fallbackResponse.json();
      const page = Object.values(fallbackData.query?.pages || {}).find(item => item.thumbnail?.source);
      if (page) result[place.name] = page.thumbnail.source;
    } catch { /* Keep the other place photos available if one lookup fails. */ }
  }));
  placeImageCache.set(countryCode, result);
  return result;
}

function PlaceImage({place, countryName, image}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [image]);
  if (!image || failed) return <div className="place-photo-loading" role="img" aria-label={`Photo unavailable for ${place.name}`}>Photo unavailable</div>;
  return <img src={image} alt={`${place.name}, ${countryName}`} loading="lazy" decoding="async" onError={() => setFailed(true)}/>;
}

export function Countries({ initialCountries }) {
  const seo = getStaticSeo('/countries');
  const [data, setData] = useState(initialCountries || localDestinations);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All destinations');

  useEffect(() => {
    let active = true;
    api.get('/countries')
      .then(response => {
        if (active && Array.isArray(response.data)) {
          setData(response.data.map(country => country.countryCode === 'EG' ? { ...country, image: 'https://images.unsplash.com/photo-1570026517541-258404ea3bfc?auto=format&fit=crop&fm=jpg&q=85&w=1600' } : country));
        }
      })
      .catch(() => {})
      .finally(() => { active = false; });
    return () => { active = false; };
  }, []);

  const regions = ['All destinations', ...new Set(data.map(country => country.region))];
  const filtered = data.filter(country =>
    (region === 'All destinations' || country.region === region) &&
    country.countryName.toLowerCase().includes(search.toLowerCase()),
  );

  return <>
    <Seo {...seo}/>
    <div className="page-banner"><div className="container">
      <div className="eyebrow"><span/> YOUR NEXT DESTINATION</div>
      <h1>A world of <em>possibility.</em></h1>
      <p>Find inspiration for what’s next. We’ll help you understand the visa pathways worth exploring.</p>
      <div className="banner-search"><Search/><input placeholder="Search a destination…" value={search} onChange={event => setSearch(event.target.value)}/><span>{filtered.length} destinations</span></div>
    </div></div>
    <section className="container countries-page">
      <div className="filters">{regions.map(item => <button className={item === region ? 'filter active' : 'filter'} key={item} onClick={() => setRegion(item)}>{item}</button>)}</div>
      {filtered.length === 0 ? <div className="empty-card">No destinations match that search yet.</div> : <div className="country-grid">{filtered.map(country => <Link to={`/countries/${country._id || country.countryCode}`} className="country-card" key={country._id || country.countryCode}>
        <div className="country-image"><img src={country.image} alt={country.countryName}/><span>{country.flag} <small>{country.region}</small></span><div className="country-hover"><ArrowUpRight/></div></div>
        <div className="country-content"><h3>{country.countryName}</h3><p>{country.description}</p><span className="country-link">Explore destination <ArrowRight size={15}/></span></div>
      </Link>)}</div>}
      <div className="country-note"><ShieldCheck size={18}/><p>Information is general guidance. Visa availability, eligibility and requirements vary by destination and individual circumstances.</p></div>
    </section>
  </>;
}

export function CountryDetail({ initialCountry, initialCountries }) {
  const { id } = useParams();
  const fallback = localDestinations.find(country => country.countryCode.toLowerCase() === id?.toLowerCase());
  const initialMatchesRoute = initialCountry && [initialCountry._id, initialCountry.countryCode].some(value => String(value).toLowerCase() === id?.toLowerCase());
  const [country, setCountry] = useState(initialMatchesRoute ? initialCountry : fallback || null);
  const [error, setError] = useState('');
  const [placeImages, setPlaceImages] = useState({});
  const [destinationRecords, setDestinationRecords] = useState(initialCountries || localDestinations);

  useEffect(() => {
    if (initialCountries?.length) {
      setDestinationRecords(initialCountries);
      return undefined;
    }
    let active = true;
    api.get('/countries').then(response => {
      if (active && Array.isArray(response.data)) setDestinationRecords(response.data);
    }).catch(() => {});
    return () => { active = false; };
  }, [initialCountries]);

  useEffect(() => {
    let active = true;
    setCountry(initialMatchesRoute ? initialCountry : fallback || null);
    setError('');
    api.get(`/countries/${id}`)
      .then(response => { if (active) setCountry(response.data.countryCode === 'EG' ? { ...response.data, image: 'https://images.unsplash.com/photo-1570026517541-258404ea3bfc?auto=format&fit=crop&fm=jpg&q=85&w=1600' } : response.data); })
      .catch(() => {
        if (active && !fallback && !initialMatchesRoute) setError('Destination details could not be loaded. Please try again later.');
      });
    return () => { active = false; };
  }, [id, fallback, initialCountry, initialMatchesRoute]);

  const highlights = country ? getCountryHighlight(country) : [];
  const editorial = country ? getCountryEditorial(country) : null;
  const seo = country ? getCountrySeo(country, `/countries/${encodeURIComponent(country._id || country.countryCode)}`) : null;
  const relatedCountries = country ? destinationRecords.filter(item => item.region === country.region && item.countryCode !== country.countryCode).slice(0, 4) : [];

  useEffect(() => {
    if (!country) return undefined;
    const controller = new AbortController();
    setPlaceImages(placeImageCache.get(country.countryCode) || {});
    getPlaceImages(highlights, country.countryName, country.countryCode, controller.signal, setPlaceImages)
      .then(setPlaceImages)
      .catch(() => {});
    return () => controller.abort();
  }, [country?.countryCode, country?.countryName]);

  if (error) return <div className="container detail-error">{error}<p><Link to="/countries">Back to destinations</Link></p></div>;
  if (!country) return <div className="load-state"><span className="spinner"/></div>;

  return <>
    {seo && <Seo {...seo}/>}
    <div className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(11,36,53,.76),rgba(11,36,53,.1)),url(${country.image})` }}>
      <div className="container detail-hero-inner"><Link to="/countries" className="detail-back"><ArrowLeft size={16}/> All destinations</Link><span className="detail-flag">{country.flag} &nbsp; {country.region}</span><h1>{country.countryName}</h1><p>{country.description}</p></div>
    </div>
    <section className="detail-places">
      <div className="container">
        <div className="detail-places-heading"><div className="eyebrow"><span/> PLACES TO ADD TO YOUR LIST</div><h2>Famous in <em>{country.countryName}.</em></h2><p>Landmarks and experiences worth discovering.</p></div>
        <div className="places-grid">{highlights.map((place, index) => <article className="place-card" key={place.name}><div className="place-card-image"><PlaceImage place={place} countryName={country.countryName} image={placeImages[place.name]}/><span>{String(index + 1).padStart(2, '0')}</span></div><div className="place-card-copy"><small>{country.flag} &nbsp; {place.kind}</small><h3>{place.name}</h3><p>{place.description}</p></div></article>)}</div>
      </div>
    </section>
    <section className="container detail-body"><div className="detail-main"><div className="eyebrow"><span/> A PLACE TO BEGIN</div><h2>Get to know <em>{country.countryName}.</em></h2><p>Explore the destination highlights below, then check country-specific visa information with the official immigration or consular authority before you make an application.</p><div className="detail-disclaimer"><ShieldCheck/><p>MondeVisa does not guarantee visa approval or influence the outcome. The final decision to issue or refuse a visa rests solely with the relevant embassy, consulate, or immigration authority.</p></div></div>
      <aside className="check-card"><span className="check-icon">✳</span><h3>Start with the details that shape your plans.</h3><p>For an initial enquiry, it helps to know:</p><ul><li><span>✓</span>Your passport nationality and current residence</li><li><span>✓</span>Your reason for travelling</li><li><span>✓</span>Your approximate travel dates and intended stay</li><li><span>✓</span>Any relevant personal circumstances</li></ul><small>This is a planning checklist, not an official document requirement or eligibility test.</small><Link to="/signup" className="btn btn-ink">Ask us about {country.countryName}<ArrowUpRight size={16}/></Link></aside>
    </section>
    <section className="container country-guide" aria-labelledby="country-guide-heading">
      <div className="country-guide-copy">
        <div className="eyebrow"><span/> TRAVEL & VISA ORIENTATION</div>
        <h2 id="country-guide-heading">Planning for <em>{country.countryName}.</em></h2>
        <p>{editorial?.overview || country.description}</p>
        <h3>Visa information and application guidance</h3>
        <p>Visa rules depend on passport nationality, where an application is made, the purpose of travel and the intended stay. Use the official authority below to check the current process, applicable category and any required evidence before applying. MondeVisa can discuss your plans, but does not decide eligibility or submit an official determination.</p>
        <h3>Eligibility overview</h3>
        <p>There is no single eligibility answer for every traveller to {country.countryName}. Your nationality, residence, travel purpose and individual circumstances can affect which official rules apply. Only the responsible government authority can assess an application; this guide does not determine eligibility.</p>
        <p className="country-official-source"><strong>Official source:</strong> {editorial?.source ? <a href={editorial.source} target="_blank" rel="noopener noreferrer">{editorial.authority} <ArrowUpRight size={14}/></a> : <>Check the responsible government immigration or foreign affairs website, or the embassy/consulate responsible for your place of residence.</>}</p>
      </div>
      <aside className="country-enquiry-types">
        <h3>What would you like to discuss?</h3>
        <p>These are general MondeVisa enquiry topics, not a list of official visa types or a statement that a category is available in {country.countryName}.</p>
        <div className="enquiry-chips">{['Tourism / visiting', 'Study', 'Work', 'Business', 'Family', 'Other purpose'].map(label => <span key={label}>{label}</span>)}</div>
        <Link to="/#services" className="country-text-link">Explore our guidance areas <ArrowRight size={15}/></Link>
      </aside>
      <div className="country-related">
        <h3>Explore more destinations</h3>
        <div>{relatedCountries.map(item => <Link key={item.countryCode} to={`/countries/${item._id || item.countryCode}`}>{item.flag} {item.countryName} <ArrowUpRight size={13}/></Link>)}</div>
      </div>
    </section>
  </>;
}
