import React from 'react';
import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { getStaticSeo } from '../../../shared/seo.js';

const effectiveDate = '14 December 2026';

function LegalPage({ eyebrow, title, path, children }) {
  return <section className="legal-page"><div className="container legal-container">
    <Seo {...getStaticSeo(path)}/>
    <Link className="legal-back" to="/">← Back to MondeVisa</Link>
    <div className="eyebrow"><span/> {eyebrow}</div>
    <h1>{title}</h1>
    <p className="legal-updated">Effective date: {effectiveDate}</p>
    <div className="legal-content">{children}</div>
    <p className="legal-contact">Questions? Contact <a href="mailto:info@mondevisa.com">info@mondevisa.com</a> or <a href="mailto:mondevisa.contact@gmail.com">mondevisa.contact@gmail.com</a>.</p>
  </div></section>;
}

export function PrivacyPolicy() {
  return <LegalPage eyebrow="YOUR INFORMATION" title="Privacy Policy" path="/privacy-policy">
    <p>This policy explains how MondeVisa handles information when you visit <a href="https://mondevisa.com">mondevisa.com</a>, create an account, or send a visa enquiry.</p>
    <h2>Information we collect</h2>
    <ul>
      <li><strong>Account details:</strong> your name, email address, and password. Passwords are stored as a one-way hash, not as readable text.</li>
      <li><strong>Enquiry details:</strong> your name, email, phone number, current country, destination, visa category, travel purpose, expected date, approximate stay, and any optional message you provide.</li>
      <li><strong>Service records:</strong> enquiry reference, submission date, status, and any notes needed to manage the enquiry.</li>
      <li><strong>Essential session data:</strong> a seven-day, HTTP-only sign-in cookie used to keep your account session secure.</li>
    </ul>
    <h2>How we use information</h2>
    <p>We use this information to create and secure accounts, review and respond to enquiries, provide the guidance requested, maintain enquiry records, and operate and protect the website. If email notifications are enabled, we use your email address to send an enquiry acknowledgement and to share the enquiry with the MondeVisa team.</p>
    <h2>Where information is stored and who processes it</h2>
    <p>Account and enquiry records are stored in MongoDB Atlas. The website and backend are hosted on Render. When email notifications are enabled, messages are sent through Resend's email API. The MondeVisa team uses its Titan mailbox provided by GoDaddy to receive messages. These providers process information as needed to deliver their hosting, database, or email services. Their own privacy and security terms also apply.</p>
    <p>Enquiry details are available to authorised MondeVisa administrators so they can respond. We do not sell personal information. We disclose information to other parties only to operate the service, when you ask us to, or when required by applicable law.</p>
    <h2>How long we keep information</h2>
    <p>We keep account and enquiry records while needed to provide and manage the service, address follow-up requests, and meet applicable legal obligations. The website currently has no automatic deletion schedule. You can ask us to delete or correct your information by emailing either address above; we may retain information that we are required or otherwise permitted to keep.</p>
    <h2>Your choices and requests</h2>
    <p>You can contact us to request access to, correction of, or deletion of your personal information, or to ask about how it is used. We will handle requests under applicable law. Essential sign-in cookies are needed for account features; this website does not currently use advertising cookies.</p>
    <h2>Security</h2>
    <p>We use measures such as password hashing, access controls for the admin area, and secure sign-in cookies. No online service can promise absolute security, so please use a unique password and contact us if you believe your account has been accessed without permission.</p>
    <h2>Changes</h2>
    <p>We may update this policy as the service changes. The effective date above shows when the current version was published.</p>
  </LegalPage>;
}

export function TermsConditions() {
  return <LegalPage eyebrow="USING OUR SERVICE" title="Terms & Conditions" path="/terms">
    <p>These terms apply when you use the MondeVisa website, create an account, or send us an enquiry. By creating an account, you agree to these terms and acknowledge the <Link to="/privacy-policy">Privacy Policy</Link>.</p>
    <h2>What MondeVisa provides</h2>
    <p>MondeVisa provides visa application guidance and document support through the website and follow-up conversations. The site is not an embassy, consulate, immigration authority, or government service. Website information is general guidance and may not reflect every rule or change for your individual case.</p>
    <h2>No visa outcome is guaranteed</h2>
    <p>We do not guarantee approval, a particular processing time, or a specific immigration outcome, and we cannot influence an official decision. The relevant embassy, consulate, or immigration authority alone decides whether to issue or refuse a visa. Requirements and outcomes depend on the destination, visa category, current rules, and the applicant’s circumstances.</p>
    <h2>Your responsibilities</h2>
    <ul>
      <li>Provide accurate and complete information when creating an account or sending an enquiry.</li>
      <li>Review all application information and documents before submitting them to an authority.</li>
      <li>Keep your account password private and tell us if you suspect unauthorised access.</li>
      <li>Use the website lawfully and do not attempt to disrupt, misuse, or gain unauthorised access to it.</li>
    </ul>
    <h2>Accounts and website content</h2>
    <p>You are responsible for activity carried out through your account. We may restrict access where there is a reasonable concern about misuse or security. Destination information, visa categories, and website features may change; always check current requirements with the relevant official authority before applying or travelling.</p>
    <h2>Third-party services</h2>
    <p>The website may link to third-party sites or use providers to host the service, store data, or deliver email. Those services are governed by their own terms and privacy notices. MondeVisa is not responsible for the content or availability of external websites.</p>
    <h2>Limits and changes</h2>
    <p>We aim to keep the website available and information useful, but do not promise uninterrupted service or that every page will always be error-free. Nothing in these terms limits rights or responsibilities that cannot be limited under applicable law. We may update these terms when the service changes; continued use after an update means the updated terms apply.</p>
    <h2>Contact</h2>
    <p>For questions about these terms, email <a href="mailto:info@mondevisa.com">info@mondevisa.com</a> or <a href="mailto:mondevisa.contact@gmail.com">mondevisa.contact@gmail.com</a>.</p>
  </LegalPage>;
}
