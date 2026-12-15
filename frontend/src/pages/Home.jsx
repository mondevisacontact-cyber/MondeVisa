import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight, ArrowRight, Compass, GraduationCap, BriefcaseBusiness,
  Building2, UsersRound, Check, Globe2, ShieldCheck, FileCheck2,
  HeartHandshake, Plane,
} from 'lucide-react';
import Seo from '../components/Seo';
import { getStaticSeo } from '../../../shared/seo.js';

const images = [
  'photo-1467269204594-9661b134dd2b',
  'photo-1493976040374-85c8e12f0c0e',
  'photo-1485738422979-f5c462d49f74',
  'photo-1506973035872-a4ec16b8e8d9',
];
const destinations = [
  ['Germany', '🇩🇪', 'Student · Work · Visitor'],
  ['Japan', '🇯🇵', 'Visitor · Student · Business'],
  ['Canada', '🇨🇦', 'Student · Work · Family'],
  ['Australia', '🇦🇺', 'Student · Visitor · Work'],
];
const visaTypes = [
  ['Tourist Visa', 'For holidays, visits & exploring', Compass],
  ['Student Visa', 'Make your next chapter count', GraduationCap],
  ['Work Visa', 'Take your career further', BriefcaseBusiness],
  ['Business Visa', 'Make global connections', Building2],
  ['Family Visa', 'Bring your people closer', UsersRound],
  ['Transit Visa', 'Pass through on your way elsewhere', ArrowRight],
  ['Airport Transit Visa (ATV)', 'Enquiries about airport transit rules for your itinerary', Plane],
  ['Border Exit & Re-entry Questions', 'Discuss official entry rules; a border run is a travel practice, not a visa category', ArrowRight],
  ['Exchange Visitor Visa', 'Study, train, or join an exchange', Globe2],
  ['Working Holiday Visa', 'Travel while taking short-term work', Compass],
  ['Dependent Visa', 'Join an eligible family member abroad', UsersRound],
  ['Spouse or Partner Visa', 'Join your spouse or partner overseas', HeartHandshake],
  ['Medical Treatment Visa', 'Travel for planned medical care', HeartHandshake],
  ['Seasonal Work Visa', 'Take temporary or seasonal work', BriefcaseBusiness],
  ['Investor or Entrepreneur Visa', 'Build or invest in a business abroad', Building2],
  ['Digital Nomad Visa', 'Work remotely while living abroad', Globe2],
  ['Long-Term Resident (LTR) — Thailand', 'Thailand’s programme for defined long-stay applicant groups', Globe2],
  ['Destination Thailand Visa (DTV)', 'Thailand’s route for qualifying workcation or Thai soft-power activities', Plane],
  ['Retirement / Long-Stay Visa', 'Retirement-focused routes vary by destination and official visa category', Compass],
  ['Religious Worker Visa', 'Travel for eligible faith-based work', ShieldCheck],
  ['Diplomatic or Official Visa', 'Travel on government or official duty', ShieldCheck],
  ['Crew or Seafarer Visa', 'Join a ship, airline, or vessel crew', Compass],
  ['Permanent Residence Visa', 'Explore long-term or immigrant pathways', Globe2],
  ['Humanitarian Visa', 'Explore eligible protection pathways', HeartHandshake],
  ['Internship or Trainee Visa', 'Complete a placement or professional training', FileCheck2],
];

export default function Home() {
  const seo = getStaticSeo('/');
  return <>
    <Seo {...seo}/>
    <section className="hero">
      <div className="hero-image"/><div className="hero-shade"/>
      <div className="container hero-content">
        <div className="eyebrow hero-eye"><span/> PERSONAL GUIDANCE. GLOBAL POSSIBILITIES.</div>
        <h1>Your next chapter<br/>has a <em>destination.</em></h1>
        <p>Big plans deserve good guidance. Get personal support for your visa journey, wherever it takes you.</p>
        <div className="hero-buttons"><Link className="btn btn-teal" to="/signup">Let’s get started <ArrowUpRight size={17}/></Link><Link className="btn btn-ghost" to="/countries">Explore destinations <ArrowRight size={16}/></Link></div>
        <div className="hero-proof"><div className="avatar-stack"><i>✦</i><i>✧</i><i>✺</i></div><span>Guidance for every kind of journey</span></div>
      </div>
      <div className="hero-note"><Globe2 size={18}/> Thoughtful advice. Wherever you’re going.</div><div className="hero-index">01 <span/> 04</div>
    </section>
    <section className="trust-strip"><div className="container trust-inner"><span>HERE FOR YOUR NEXT CHAPTER</span><b>Personalised, one-to-one guidance</b><b>Clear next steps, every time</b><b>Support through your preparation</b></div></section>
    <section className="section" id="services"><div className="container">
      <div className="section-head"><div><div className="eyebrow"><span/> HOW WE CAN HELP</div><h2>Every journey is <em>different.</em></h2></div><p>Explore general visa enquiry topics. Names, availability, and eligibility vary by destination and circumstances. A border run is a travel practice, not an official visa category.</p></div>
      <div className="service-grid">{visaTypes.map(([name, description, Icon], index) => <Link to="/signup" className="service-card" key={name}><div className="service-icon"><Icon size={22}/></div><div className="service-no">{String(index + 1).padStart(2, '0')}</div><h3>{name}</h3><p>{description}</p><span className="card-arrow"><ArrowUpRight size={17}/></span></Link>)}</div>
      <div className="service-scope"><h3>What our guidance includes</h3><p>After you create an account and send an enquiry, MondeVisa can discuss your travel plans, explain general application steps, and help you organise and prepare supporting documents. The exact support depends on your destination and circumstances. You remain responsible for checking the current official rules, reviewing your application, and submitting it to the relevant authority yourself. MondeVisa does not make eligibility decisions or guarantee an outcome.</p></div>
    </div></section>
    <section className="dest-section"><div className="container"><div className="section-head"><div><div className="eyebrow"><span/> THE WORLD, OPEN</div><h2>Where will you <em>go?</em></h2></div><Link className="text-link" to="/countries">Discover all destinations <ArrowRight size={16}/></Link></div>
      <div className="dest-grid">{destinations.map(([name, flag, types], index) => <Link to="/countries" className="dest-card" key={name}><img src={`https://images.unsplash.com/${images[index]}?auto=format&fit=crop&w=800&q=85`} alt={name}/><div className="dest-overlay"/><span className="dest-flag">{flag}</span><div className="dest-meta"><span>{types}</span><h3>{name}</h3></div><span className="dest-arrow"><ArrowUpRight size={17}/></span></Link>)}</div>
    </div></section>
    <section className="about-section" id="about"><div className="container about-grid"><div className="about-visual"><div className="about-photo"/><div className="about-badge"><span>✳</span><b>A little more<br/>human.</b><small>By design.</small></div><div className="about-caption">GOOD ADVICE. GOOD PEOPLE. GOOD JOURNEYS.</div></div>
      <div className="about-copy"><div className="eyebrow"><span/> WHY MONDEVISA</div><h2>More than paperwork.<br/><em>A person in your corner.</em></h2><p>Moving, studying, working, reuniting — the reason matters. We take the time to understand yours, explain your options, and help you feel ready for each next step.</p>
        <div className="value-list">{[['Guidance that gets you','Advice shaped around your goals and circumstances.'],['A process you can follow','Clear expectations and practical steps, without the guesswork.'],['Here when things get complex','A responsive human to talk things through with along the way.']].map(([title, description]) => <div className="value-item" key={title}><span><Check size={16}/></span><div><b>{title}</b><small>{description}</small></div></div>)}</div><Link to="/signup" className="btn btn-ink">Meet your guide <ArrowUpRight size={16}/></Link>
      </div></div></section>
    <section className="steps-section"><div className="container"><div className="eyebrow"><span/> A CLEARER WAY FORWARD</div><h2>It starts with a <em>conversation.</em></h2><div className="steps-grid">{[['01','Tell us what you’re planning','Share a little about your destination and what you hope to do there.'],['02','Get clarity on your options','We’ll listen, learn about your situation, and talk through relevant pathways.'],['03','Prepare with a partner','Get practical guidance and support as you work through your next steps.']].map(([number, title, description]) => <div className="step-card" key={number}><span>{number}</span><h3>{title}</h3><p>{description}</p><i/></div>)}</div></div></section>
    <section className="quote-section"><div className="container quote-inner"><div><div className="eyebrow eyebrow-light"><span/> A NOTE ON OUR WORK</div><h2>Good guidance makes<br/>the <em>journey lighter.</em></h2></div><div className="quote-copy"><p>“You bring the dream. We’ll bring the care, the clarity, and a plan for what comes next.”</p><span>MONDEVISA BRAND STATEMENT</span></div></div><div className="quote-orbit"/></section>
    <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow"><span/> YOUR NEXT CHAPTER STARTS HERE</div><h2>Let’s talk about <em>where next.</em></h2><p>A good journey begins with a simple conversation.</p></div><Link to="/signup" className="btn btn-ink">Start your enquiry <ArrowUpRight size={16}/></Link></div></section>
  </>;
}
