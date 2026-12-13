import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Globe2, Search, ShieldCheck } from 'lucide-react';
import api from '../services/api';
import { destinations as localDestinations } from '../data/destinations';
import { getCountryHighlight } from '../data/countryHighlights';

function PlaceImage({place, countryName}) {
  const [image, setImage] = useState('');
  useEffect(() => {
    let active = true;
    const query = encodeURIComponent(`"${place.name}" ${countryName}`);
    fetch(`https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${query}&gsrnamespace=0&gsrlimit=5&prop=pageimages&piprop=thumbnail&pithumbsize=1000&format=json&origin=*`)
      .then(response => response.json())
      .then(data => {
        const pages = Object.values(data.query?.pages || {});
        if (active) setImage(pages.find(page => page.thumbnail?.source)?.thumbnail.source || '');
      })
      .catch(() => { if (active) setImage(''); });
    return () => { active = false; };
  }, [place.name, countryName]);
  if (!image) return <div className="place-photo-loading" role="img" aria-label={`Photo of ${place.name}`}>Finding {place.name} photo…</div>;
  return <img src={image} alt={`${place.name}, ${countryName}`} loading="lazy" onError={() => setImage('')}/>;
}

export function Countries() {
  const [data, setData] = useState(localDestinations);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('All destinations');

  useEffect(() => {
    let active = true;
    api.get('/countries')
      .then(response => {
        if (active && Array.isArray(response.data) && response.data.length) {
          const byCode = new Map([...localDestinations, ...response.data].map(country => [country.countryCode, country]));
          setData([...byCode.values()].map(country => country.countryCode === 'EG' ? { ...country, image: 'https://images.unsplash.com/photo-1570026517541-258404ea3bfc?auto=format&fit=crop&fm=jpg&q=85&w=1600' } : country));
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

export function CountryDetail() {
  const { id } = useParams();
  const fallback = localDestinations.find(country => country.countryCode.toLowerCase() === id?.toLowerCase());
  const [country, setCountry] = useState(fallback || null);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setCountry(fallback || null);
    setError('');
    api.get(`/countries/${id}`)
      .then(response => { if (active) setCountry(response.data.countryCode === 'EG' ? { ...response.data, image: 'https://images.unsplash.com/photo-1570026517541-258404ea3bfc?auto=format&fit=crop&fm=jpg&q=85&w=1600' } : response.data); })
      .catch(() => {
        if (active && !fallback) setError('Destination details could not be loaded. Please try again later.');
      });
    return () => { active = false; };
  }, [id, fallback]);

  if (error) return <div className="container detail-error">{error}<p><Link to="/countries">Back to destinations</Link></p></div>;
  if (!country) return <div className="load-state"><span className="spinner"/></div>;
  const highlights = getCountryHighlight(country);

  return <>
    <div className="detail-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(11,36,53,.76),rgba(11,36,53,.1)),url(${country.image})` }}>
      <div className="container detail-hero-inner"><Link to="/countries" className="detail-back"><ArrowLeft size={16}/> All destinations</Link><span className="detail-flag">{country.flag} &nbsp; {country.region}</span><h1>{country.countryName}</h1><p>{country.description}</p></div>
    </div>
    <section className="detail-places">
      <div className="container">
        <div className="detail-places-heading"><div className="eyebrow"><span/> PLACES TO ADD TO YOUR LIST</div><h2>Famous in <em>{country.countryName}.</em></h2><p>Landmarks and experiences worth discovering.</p></div>
        <div className="places-grid">{highlights.map((place, index) => <article className="place-card" key={place.name}><div className="place-card-image"><PlaceImage place={place} countryName={country.countryName}/><span>{String(index + 1).padStart(2, '0')}</span></div><div className="place-card-copy"><small>{country.flag} &nbsp; {place.kind}</small><h3>{place.name}</h3><p>{place.description}</p></div></article>)}</div>
      </div>
    </section>
    <section className="container detail-body"><div className="detail-main"><div className="eyebrow"><span/> A PLACE TO BEGIN</div><h2>Get to know <em>{country.countryName}.</em></h2><p>{country.overview || country.description} Every visa journey is personal. The right pathway depends on the reason for travel, your circumstances and current official guidance.</p><div className="detail-disclaimer"><ShieldCheck/><p>Visa eligibility and requirements depend on current immigration rules and your individual profile. No visa outcome is guaranteed.</p></div></div>
      <aside className="check-card"><span className="check-icon">✳</span><h3>A little preparation goes a long way.</h3><p>Documents commonly needed when exploring a visa application:</p><ul>{country.generalRequirements.map(item => <li key={item}><span>✓</span>{item}</li>)}</ul><small>Requirements vary by visa type and individual case.</small><Link to="/signup" className="btn btn-ink">Ask us about {country.countryName}<ArrowUpRight size={16}/></Link></aside>
    </section>
  </>;
}
