require('dotenv').config();
const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: true, limit: '20kb' }));
app.use(express.static(__dirname));

const ipStore = new Map();
function checkSpam(ip) {
  const now = Date.now();
  const recent = (ipStore.get(ip) || []).filter(t => now - t < 3600000);
  if (recent.length >= 3) { ipStore.set(ip, recent); return false; }
  recent.push(now);
  ipStore.set(ip, recent);
  return true;
}

let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
  });
} else {
  console.warn('WARNING: Set EMAIL_USER and EMAIL_PASS in your .env file.');
}

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/contact', async (req, res) => {
  const name = String(req.body.name || '').trim();
  const message = String(req.body.message || '').trim();

  if (!name || !message)
    return res.status(400).json({ success: false, msg: 'Name and message are required.' });
  if (name.length > 80)
    return res.status(400).json({ success: false, msg: 'Name must be 80 characters or fewer.' });
  if (message.length > 1000)
    return res.status(400).json({ success: false, msg: 'Message must be 1000 characters or fewer.' });
  if (!checkSpam(req.ip || 'unknown'))
    return res.status(429).json({ success: false, msg: 'Maximum 3 messages per hour. Please try later.' });
  if (!transporter)
    return res.status(503).json({ success: false, msg: 'Email is not configured yet. Please try again later.' });

  const mailText = [
    'Tonmoy, you received a new portfolio message.',
    '-------------------------------------------',
    `Name: ${name}`,
    '',
    'Message:',
    message,
    '',
    `Time: ${new Date().toLocaleString('en-BD', { timeZone: 'Asia/Dhaka' })}`
  ].join('\n');

  try {
    await transporter.sendMail({
      from: `"Tonmoy Portfolio" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `Portfolio contact message from ${name}`,
      text: mailText
    });
    return res.json({ success: true, msg: 'Message sent successfully. Thank you!' });
  } catch (err) {
    console.error('MAIL ERROR:', err.message);
    return res.status(500).json({ success: false, msg: 'Email could not be sent. Please try again later.' });
  }
});

app.get('*', (req, res, next) => {
  if (req.path.includes('.')) return next();
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Tonmoy portfolio server running on port ${PORT}`));
