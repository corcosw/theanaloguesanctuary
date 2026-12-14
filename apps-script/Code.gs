/**
 * The Analogue Sanctuary – contact form handler.
 * Deploy as a Web App (Execute as: Me, Who has access: Anyone).
 */
const ROUTES = {
  reset: { to: 'lifepathguideinfo+reset@gmail.com', subject: 'RESET enquiry' },
  dates: { to: 'lifepathguideinfo+dates@gmail.com', subject: 'Checking dates enquiry' }
};

function doPost(e) {
  const p = (e && e.parameter) || {};
  if (p.website) return out({ ok: true }); // honeypot: silently drop bots

  const route = ROUTES[p.service];
  const email = String(p.email || '').trim();
  const message = String(p.message || '').trim();
  if (!route || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return out({ ok: false, error: 'Invalid submission' });
  }
  const name = String(p.name || '').trim();

  MailApp.sendEmail({
    to: route.to,
    replyTo: email,
    subject: route.subject + (name ? ' – ' + name : ''),
    body: 'Name: ' + (name || '(not given)') + '\nEmail: ' + email + '\n\n' + message
  });
  return out({ ok: true });
}

function doGet() { return out({ ok: true, status: 'running' }); }

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor to authorise and test sending.
function testSend() {
  doPost({ parameter: { service: 'reset', email: 'lifepathguideinfo@gmail.com', name: 'Test', message: 'Test message' } });
}
