import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Brand from '../components/Brand';
import Seo from '../components/Seo';
import { getStaticSeo } from '../../../shared/seo.js';

export default function Auth({ signup = false }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', acceptedPolicies: false });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false);

  const change = event => setForm({ ...form, [event.target.name]: event.target.type === 'checkbox' ? event.target.checked : event.target.value });

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (signup && form.password !== form.confirm) return setError('Your passwords do not match.');
    if (signup && !form.acceptedPolicies) return setError('Please accept the Privacy Policy and Terms & Conditions.');
    if (form.password.length < 8) return setError('Use at least 8 characters for your password.');
    setBusy(true);
    try {
      const user = signup
        ? await register(form)
        : await login({ email: form.email, password: form.password });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setBusy(false);
    }
  }

  return <div className="auth-page">
    <Seo {...getStaticSeo(signup ? '/signup' : '/login')}/>
    <div className="auth-photo">
      <div className="auth-bg"/><div className="auth-scrim"/>
      <div className="auth-brand"><Brand light/></div>
      <div className="auth-photo-copy"><span>GO PLACES. FEEL PREPARED.</span><h2>The world is full<br/>of <em>what’s next.</em></h2><p>Good guidance makes the difference between wondering and knowing where to start.</p></div>
      <div className="auth-footnote">YOUR JOURNEY. OUR GUIDANCE.</div>
    </div>
    <div className="auth-side">
      <Link className="back-home" to="/"><ArrowLeft size={16}/> Back to home</Link>
      <div className="auth-box">
        <div className="eyebrow"><span/> {signup ? 'YOUR NEXT CHAPTER' : 'WELCOME BACK'}</div>
        <h1>{signup ? 'A world of possibilities.' : 'Your journey, continued.'}</h1>
        <p className="auth-sub">{signup ? 'Create an account and let’s get to know what you’re planning.' : 'Sign in to pick up right where you left off.'}</p>
        <form onSubmit={submit} className="form-stack">
          {signup && <label>Full name<input name="name" value={form.name} onChange={change} placeholder="Your full name" required minLength="2" autoComplete="name"/></label>}
          <label>Email address<input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required autoComplete="email"/></label>
          <label>Password<span className="password-wrap"><input name="password" type={show ? 'text' : 'password'} value={form.password} onChange={change} placeholder="At least 8 characters" required minLength="8" autoComplete={signup ? 'new-password' : 'current-password'}/><button type="button" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>
          {signup && <label>Confirm password<input name="confirm" type="password" value={form.confirm} onChange={change} placeholder="Enter your password again" required autoComplete="new-password"/></label>}
          {signup && <label className="policy-consent"><input type="checkbox" name="acceptedPolicies" checked={form.acceptedPolicies} onChange={change} required/><span>I agree to the <Link to="/terms" target="_blank" rel="noreferrer">Terms &amp; Conditions</Link> and acknowledge the <Link to="/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</Link>.</span></label>}
          {error && <div className="form-error">{error}</div>}
          <button className="btn btn-ink auth-submit" disabled={busy}>{busy ? 'Please wait…' : signup ? 'Create your account' : 'Sign in'} <ArrowRight size={16}/></button>
        </form>
        <div className="auth-secure"><ShieldCheck size={16}/> Your information is kept secure</div>
        <p className="auth-switch">{signup ? 'Already have an account?' : 'New to MondeVisa?'} <Link to={signup ? '/login' : '/signup'}>{signup ? 'Sign in' : 'Create an account'}</Link></p>
        <p className="auth-disclaimer"><strong>Visa disclaimer:</strong> MondeVisa provides application guidance and document support, but does not guarantee approval or influence the outcome. The final decision rests solely with the relevant embassy, consulate, or immigration authority.</p>
      </div>
    </div>
  </div>;
}
