const RESEND_EMAILS_URL = 'https://api.resend.com/emails';

async function sendTransactionalEmail({ apiKey, from, to, subject, text, replyTo }) {
  try {
    const response = await fetch(RESEND_EMAILS_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ from, to: [to], subject, text, reply_to: replyTo }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      const result = await response.json().catch(() => ({}));
      console.warn(`Resend rejected an enquiry email (HTTP ${response.status}): ${result.message || result.name || 'request rejected'}`);
      return false;
    }

    return true;
  } catch (error) {
    console.warn(`Resend enquiry email request failed (${error.name || 'network error'}).`);
    return false;
  }
}

export async function sendEnquiryNotifications(enquiry) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { configured: false };

  const from = process.env.RESEND_FROM_EMAIL || 'MondeVisa <info@mondevisa.com>';
  const adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || 'info@mondevisa.com';
  const customerText = [
    `Hello ${enquiry.fullName},`,
    '',
    `We have received your visa enquiry (${enquiry.enquiryId}).`,
    `Destination: ${enquiry.destinationCountry}`,
    `Visa category: ${enquiry.visaType}`,
    '',
    'A MondeVisa team member will follow up using the contact details you provided.',
    'This acknowledgement does not indicate visa approval. The final decision rests with the relevant immigration authority.',
    '',
    'MondeVisa',
    'info@mondevisa.com',
  ].join('\n');
  const adminText = [
    'A new visa enquiry was submitted on mondevisa.com.',
    '',
    `Reference: ${enquiry.enquiryId}`,
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Current country: ${enquiry.currentCountry}`,
    `Destination: ${enquiry.destinationCountry}`,
    `Visa category: ${enquiry.visaType}`,
    `Expected travel date: ${enquiry.travelDate ? new Date(enquiry.travelDate).toLocaleDateString('en-IN') : 'Not provided'}`,
    `Approximate stay: ${enquiry.duration || 'Not provided'}`,
    '',
    'Purpose of travel:',
    enquiry.purpose,
    '',
    'Additional message:',
    enquiry.additionalMessage || 'Not provided',
  ].join('\n');

  const [customerSent, adminSent] = await Promise.all([
    sendTransactionalEmail({ apiKey, from, to: enquiry.email, subject: 'We received your MondeVisa enquiry', text: customerText, replyTo: adminEmail }),
    sendTransactionalEmail({ apiKey, from, to: adminEmail, subject: 'New MondeVisa visa enquiry', text: adminText, replyTo: enquiry.email }),
  ]);

  return { configured: true, customerSent, adminSent };
}
