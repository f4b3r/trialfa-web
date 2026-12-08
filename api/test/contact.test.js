const test = require('node:test');
const assert = require('node:assert');
const { parseContact, buildMail, isAllowedOrigin } = require('../src/lib/contact');

test('valid payload', () => {
  const r = parseContact({ name: 'Mario', email: 'mario@example.it', message: 'Ciao\r\nriga', company: 'Pizzeria' });
  assert.equal(r.ok, true);
  assert.equal(r.spam, false);
  assert.equal(r.data.message, 'Ciao\nriga');
  const mail = buildMail(r.data, { from: 'info@trialfa.eu', to: 'info@trialfa.eu' });
  assert.equal(mail.replyTo.address, 'mario@example.it');
  assert.match(mail.subject, /Mario \(Pizzeria\)/);
  assert.doesNotMatch(mail.text, /Telefono/);
});

test('header injection is flattened', () => {
  const r = parseContact({ name: 'A\r\nBcc: x@y.z', email: 'a@b.it', message: 'm' });
  assert.equal(r.data.name.includes('\n'), false);
});

test('rejects bad input', () => {
  assert.equal(parseContact(null).ok, false);
  assert.equal(parseContact([]).ok, false);
  assert.equal(parseContact({ name: 'A', email: 'nope', message: 'm' }).error, 'invalid-email');
  assert.equal(parseContact({ name: '', email: 'a@b.it', message: 'm' }).error, 'missing-fields');
  assert.equal(parseContact({ name: 'A', email: 'a@b.it\nBcc:x@y.z', message: 'm' }).ok, false);
});

test('honeypot', () => {
  assert.deepEqual(parseContact({ website: 'http://spam' }), { ok: true, spam: true });
});

test('origin', () => {
  const allowed = ['https://www.trialfa.eu'];
  assert.equal(isAllowedOrigin('https://www.trialfa.eu', allowed), true);
  assert.equal(isAllowedOrigin('https://evil.com', allowed), false);
  assert.equal(isAllowedOrigin(null, allowed), true);
});
