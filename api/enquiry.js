import nodemailer from 'nodemailer';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 10;
const ipRequests = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const history = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (history.length >= RATE_LIMIT_MAX) return true;
  history.push(now);
  ipRequests.set(ip, history);
  return false;
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getRecipients(category) {
  const recipients = new Set(['sale@artisanexports.in']);
  if (category === 'General Business Enquiry') {
    recipients.add('info@artisanexports.in');
  }
  if (category === 'Customised / Personal Order') {
    recipients.add('chahat@artisanexports.in');
  }
  return Array.from(recipients);
}

function createTransporter() {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: process.env.SMTP_SECURE !== 'false',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (isRateLimited(String(ip))) {
    return res.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  try {
    const data = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};

    // Honeypot check
    if (data.website) {
      return res.status(200).json({ ok: true });
    }

    const {
      fullName,
      companyName,
      email,
      country,
      phone,
      productCategory,
      estimatedQuantity,
      customisation,
      message,
    } = data;

    if (!fullName || !email || !country || !phone || !message || !isValidEmail(email)) {
      return res
        .status(400)
        .json({ error: 'Please complete all required fields with a valid business email.' });
    }

    const transporter = createTransporter();
    if (!transporter) {
      return res.status(503).json({
        error:
          'Email service is not configured yet on the server. Please contact sale@artisanexports.in directly.',
      });
    }

    const recipients = getRecipients(productCategory);
    const submittedAt = new Date().toISOString();

    await transporter.sendMail({
      from: `"Artisan Bharat Exports" <${process.env.SMTP_USER}>`,
      to: recipients.join(', '),
      replyTo: email,
      subject: `New Website Enquiry – ${productCategory || 'General'} – Artisan Bharat Exports`,
      text: [
        `Customer Name: ${fullName}`,
        `Company Name: ${companyName || 'N/A'}`,
        `Business Email: ${email}`,
        `Country: ${country}`,
        `Phone/WhatsApp: ${phone}`,
        `Product Category: ${productCategory || 'N/A'}`,
        `Estimated Quantity: ${estimatedQuantity || 'N/A'}`,
        `Customisation Requirements: ${customisation || 'N/A'}`,
        `Submitted At: ${submittedAt}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    });

    await transporter.sendMail({
      from: `"Artisan Bharat Exports" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'We have received your enquiry – Artisan Bharat Exports',
      text: 'Thank you for contacting Artisan Bharat Exports. We have received your enquiry and appreciate your interest in our handcrafted collections. Our team will review your requirements and get back to you.',
    });

    return res.status(200).json({
      ok: true,
      message:
        'Thank you for contacting Artisan Bharat Exports. We have received your enquiry and appreciate your interest in our handcrafted collections. Our team will review your requirements and get back to you.',
    });
  } catch (err) {
    console.error('Enquiry error:', err);
    return res.status(500).json({
      error: 'Unable to send enquiry right now. Please email sale@artisanexports.in directly.',
    });
  }
}
