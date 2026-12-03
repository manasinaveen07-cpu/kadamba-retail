const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = path.join(PUBLIC_DIR, 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const NEWSLETTER_FILE = path.join(DATA_DIR, 'newsletter.json');
const VALID_DEPARTMENTS = new Set(['supermart', 'financial', 'suppliers', 'stores']);

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function isValidContact(contact) {
  if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)) return true;
  const digits = contact.replace(/\D/g, '');
  return /^[\d\s+\-().]{10,18}$/.test(contact) && digits.length >= 10 && digits.length <= 15;
}

function handleEnquirySubmission(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Allow': 'POST', 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  let rawBody = '';
  let aborted = false;
  req.on('data', (chunk) => {
    rawBody += chunk;
    if (rawBody.length > 32 * 1024) {
      aborted = true;
      sendJson(res, 413, { ok: false, error: 'Payload too large' });
      req.destroy();
    }
  });

  req.on('end', () => {
    if (aborted) return;
    let payload;
    try {
      payload = JSON.parse(rawBody || '{}');
    } catch (_) {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON request body' });
      return;
    }

    const name = typeof payload.name === 'string' ? payload.name.trim() : '';
    const contact = typeof payload.contact === 'string' ? payload.contact.trim() : '';
    const department = typeof payload.department === 'string' ? payload.department.trim() : '';
    const message = typeof payload.message === 'string' ? payload.message.trim() : '';

    if (name.length < 2 || name.length > 120) {
      sendJson(res, 400, { ok: false, error: 'Please enter your full name (2-120 characters).' });
      return;
    }
    if (!isValidContact(contact)) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid email address or 10-digit phone number.' });
      return;
    }
    if (!VALID_DEPARTMENTS.has(department)) {
      sendJson(res, 400, { ok: false, error: 'Please select a valid department.' });
      return;
    }
    if (message.length < 5 || message.length > 2000) {
      sendJson(res, 400, { ok: false, error: 'Please enter a message (at least 5 characters).' });
      return;
    }

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      let entries = [];
      if (fs.existsSync(ENQUIRIES_FILE)) {
        try {
          const existing = JSON.parse(fs.readFileSync(ENQUIRIES_FILE, 'utf8'));
          if (Array.isArray(existing)) entries = existing;
        } catch (_) {
          entries = [];
        }
      }
      const record = {
        id: 'INQ-' + Date.now().toString(36).toUpperCase(),
        submittedAt: new Date().toISOString(),
        name,
        contact,
        department,
        message
      };
      entries.push(record);
      fs.writeFileSync(ENQUIRIES_FILE, JSON.stringify(entries, null, 2), 'utf8');
      sendJson(res, 201, {
        ok: true,
        id: record.id,
        department: record.department,
        submittedAt: record.submittedAt
      });
    } catch (err) {
      console.error('Failed to save enquiry:', err);
      sendJson(res, 500, { ok: false, error: 'Failed to save enquiry on server.' });
    }
  });
}

function isValidEmail(email) {
  return typeof email === 'string'
    && email.length <= 254
    && /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email);
}

function handleNewsletterSubscription(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Allow': 'POST', 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
    return;
  }

  let rawBody = '';
  let aborted = false;
  req.on('data', (chunk) => {
    rawBody += chunk;
    if (rawBody.length > 16 * 1024) {
      aborted = true;
      sendJson(res, 413, { ok: false, error: 'Payload too large' });
      req.destroy();
    }
  });

  req.on('end', () => {
    if (aborted) return;
    let payload;
    try {
      payload = JSON.parse(rawBody || '{}');
    } catch (_) {
      sendJson(res, 400, { ok: false, error: 'Invalid JSON request body' });
      return;
    }

    const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
    if (!isValidEmail(email)) {
      sendJson(res, 400, { ok: false, error: 'Please enter a valid email address.' });
      return;
    }

    try {
      fs.mkdirSync(DATA_DIR, { recursive: true });
      let subscribers = [];
      if (fs.existsSync(NEWSLETTER_FILE)) {
        try {
          const existing = JSON.parse(fs.readFileSync(NEWSLETTER_FILE, 'utf8'));
          if (Array.isArray(existing)) subscribers = existing;
        } catch (_) {
          subscribers = [];
        }
      }

      const duplicate = subscribers.find((item) => item && item.email === email);
      if (duplicate) {
        sendJson(res, 200, {
          ok: true,
          alreadySubscribed: true,
          id: duplicate.id,
          email,
          message: 'This email is already subscribed to the Weekly Santhe Bulletin.'
        });
        return;
      }

      const record = {
        id: 'SUB-' + Date.now().toString(36).toUpperCase(),
        subscribedAt: new Date().toISOString(),
        email
      };
      subscribers.push(record);
      fs.writeFileSync(NEWSLETTER_FILE, JSON.stringify(subscribers, null, 2), 'utf8');
      sendJson(res, 201, {
        ok: true,
        alreadySubscribed: false,
        id: record.id,
        email,
        subscribedAt: record.subscribedAt,
        message: 'Subscribed to Weekly Santhe Bulletin!'
      });
    } catch (err) {
      console.error('Failed to save newsletter subscription:', err);
      sendJson(res, 500, { ok: false, error: 'Failed to save subscription on server.' });
    }
  });
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.md': 'text/markdown; charset=utf-8'
};

const routeAliases = {
  '/': '/index.html',
  '/home': '/index.html',
  '/supermart': '/supermart.html',
  '/financial-services': '/financial-services.html',
  '/suppliers': '/suppliers.html',
  '/stores': '/stores.html',
  '/about-us': '/about-us.html',
  '/privacy-policy': '/privacy-policy.html'
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname = decodeURIComponent(parsedUrl.pathname);

  if (pathname === '/api/enquiries') {
    handleEnquirySubmission(req, res);
    return;
  }

  if (pathname === '/api/newsletter') {
    handleNewsletterSubscription(req, res);
    return;
  }

  // Check aliases
  if (routeAliases[pathname]) {
    pathname = routeAliases[pathname];
  } else if (!path.extname(pathname) && pathname !== '/') {
    // Check if pathname.html exists
    if (fs.existsSync(path.join(PUBLIC_DIR, pathname + '.html'))) {
      pathname = pathname + '.html';
    }
  }

  let filePath = path.join(PUBLIC_DIR, pathname);

  // Directory request -> try index.html
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  // Security check: stay within PUBLIC_DIR
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      // 404 fallback
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>404 - Page Not Found | Kadamba Group</title>
          <style>
            body { font-family: system-ui, sans-serif; background: #fff8f5; color: #26190e; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
            .box { text-align: center; padding: 40px; background: #fff; border-radius: 16px; box-shadow: 0 4px 20px rgba(0,0,0,0.06); max-width: 480px; }
            h1 { color: #a93800; font-size: 42px; margin: 0 0 10px; }
            p { color: #58413a; margin-bottom: 24px; font-size: 16px; }
            a { background: #f36b35; color: white; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-weight: bold; display: inline-block; }
            a:hover { background: #a93800; }
          </style>
        </head>
        <body>
          <div class="box">
            <h1>404</h1>
            <p>The page you are looking for does not exist.</p>
            <a href="/">Return to Kadamba Home</a>
          </div>
        </body>
        </html>
      `);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Length': stats.size,
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

server.listen(PORT, () => {
  console.log(`Kadamba Retail Server running at: http://localhost:${PORT}`);
  console.log(`Available routes:`);
  console.log(`  - Home:               http://localhost:${PORT}/`);
  console.log(`  - Supermart (11k+):   http://localhost:${PORT}/supermart`);
  console.log(`  - Financial Services: http://localhost:${PORT}/financial-services`);
  console.log(`  - FMCG Suppliers:     http://localhost:${PORT}/suppliers`);
  console.log(`  - Store Locations:    http://localhost:${PORT}/stores`);
  console.log(`  - About Us:           http://localhost:${PORT}/about-us`);
  console.log(`  - Privacy Policy:     http://localhost:${PORT}/privacy-policy`);
});
