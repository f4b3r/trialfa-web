const LIMITS = {
  name: 120,
  email: 254,
  company: 160,
  phone: 40,
  need: 120,
  source: 120,
  message: 5000,
};

const EMAIL_PATTERN = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;

function clean(value, max) {
  if (typeof value !== 'string') {
    return '';
  }
  return value.replace(/\r\n?/g, '\n').trim().slice(0, max);
}

function singleLine(value) {
  return value.replace(/[\r\n\t]+/g, ' ').trim();
}

function parseContact(body) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'invalid-body' };
  }
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return { ok: true, spam: true };
  }
  const data = {
    name: singleLine(clean(body.name, LIMITS.name)),
    email: singleLine(clean(body.email, LIMITS.email)),
    company: singleLine(clean(body.company, LIMITS.company)),
    phone: singleLine(clean(body.phone, LIMITS.phone)),
    need: singleLine(clean(body.need, LIMITS.need)),
    source: singleLine(clean(body.source, LIMITS.source)),
    message: clean(body.message, LIMITS.message),
  };
  if (!data.name || !data.message) {
    return { ok: false, error: 'missing-fields' };
  }
  if (!EMAIL_PATTERN.test(data.email)) {
    return { ok: false, error: 'invalid-email' };
  }
  return { ok: true, spam: false, data };
}

function buildMail(data, { from, to }) {
  const rows = [
    ['Nome', data.name],
    ['Email', data.email],
    ['Azienda', data.company],
    ['Telefono', data.phone],
    ['Esigenza', data.need],
    ['Come ci ha trovato', data.source],
  ].filter(([, value]) => value !== '');
  const text = [
    'Nuovo messaggio dal modulo di contatto di trialfa.eu',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Messaggio:',
    data.message,
  ].join('\n');
  const subject = `Contatto dal sito: ${data.name}${data.company ? ` (${data.company})` : ''}`;
  return {
    from: { name: 'Sito Trialfa', address: from },
    to,
    replyTo: { name: data.name, address: data.email },
    subject: subject.slice(0, 200),
    text,
  };
}

function isAllowedOrigin(origin, allowed) {
  if (!origin || allowed.length === 0) {
    return true;
  }
  return allowed.includes(origin);
}

module.exports = { parseContact, buildMail, isAllowedOrigin, LIMITS };
