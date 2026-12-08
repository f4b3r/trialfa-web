const { app } = require('@azure/functions');
const nodemailer = require('nodemailer');
const { parseContact, buildMail, isAllowedOrigin } = require('../lib/contact');

const MAX_BODY_BYTES = 20000;

let transporter;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'ssl0.ovh.net',
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

function reply(status, error) {
  return { status, jsonBody: error ? { ok: false, error } : { ok: true } };
}

app.http('contact', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'contact',
  handler: async (request, context) => {
    const allowed = (process.env.ALLOWED_ORIGINS || '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean);
    if (!isAllowedOrigin(request.headers.get('origin'), allowed)) {
      return reply(403, 'origin');
    }
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      context.error('SMTP_USER o SMTP_PASS non impostati');
      return reply(500, 'not-configured');
    }
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return reply(413, 'too-large');
    }
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return reply(400, 'invalid-json');
    }
    const result = parseContact(body);
    if (!result.ok) {
      return reply(400, result.error);
    }
    if (result.spam) {
      return reply(200);
    }
    const from = process.env.SMTP_USER;
    const to = process.env.CONTACT_TO || from;
    try {
      await getTransporter().sendMail(buildMail(result.data, { from, to }));
      return reply(200);
    } catch (err) {
      context.error('Invio non riuscito', err instanceof Error ? err.message : String(err));
      return reply(502, 'send-failed');
    }
  },
});
