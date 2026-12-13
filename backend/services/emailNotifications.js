import nodemailer from 'nodemailer';

function createTitanTransport() {
  const user = process.env.TITAN_EMAIL_USER;
  const pass = process.env.TITAN_EMAIL_PASSWORD;
  if (!user || !pass) return null;
  return nodemailer.createTransport({
    host: process.env.TITAN_SMTP_HOST || 'smtpout.secureserver.net',
    port: Number(process.env.TITAN_SMTP_PORT || 465),
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 8000,
  });
}

export async function sendEnquiryNotifications(enquiry) {
  const transporter = createTitanTransport();
  if (!transporter) return { configured: false };

  const from = { name: 'MondeVisa', address: process.env.TITAN_EMAIL_USER };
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

  const messages = [
    () => transporter.sendMail({ from, to: enquiry.email, replyTo: adminEmail, subject: 'We received your MondeVisa enquiry', text: customerText }),
    () => transporter.sendMail({ from, to: adminEmail, replyTo: enquiry.email, subject: 'New MondeVisa visa enquiry', text: adminText }),
  ];
  let results;
  try {
    results = await Promise.allSettled(messages.map((send) => Promise.resolve().then(send)));
  } finally {
    transporter.close();
  }
  results.forEach(result => {
    if (result.status === 'rejected') console.warn('A Titan enquiry notification email could not be delivered.');
  });
  return { configured: true, customerSent: results[0].status === 'fulfilled', adminSent: results[1].status === 'fulfilled' };
}
