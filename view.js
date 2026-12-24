import { redis } from './_redis.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export default async function handler(req, res) {
  const password = process.env.VIEW_PASSWORD;
  const expected = 'Basic ' + Buffer.from(`admin:${password}`).toString('base64');

  if (!password || req.headers.authorization !== expected) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Visitor log"');
    return res.status(401).send('Login required');
  }

  const rows = (await redis('LRANGE', 'visits', 0, 999))
    .map((s) => JSON.parse(s))
    .map((v) => `<tr><td>${esc(v.time)}</td><td>${esc(v.ip)}</td><td>${esc(v.page)}</td></tr>`)
    .join('');

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.send(`<table border="1" cellpadding="6"><tr><th>Date and time</th><th>IP address</th><th>Page</th></tr>${rows}</table>`);
}
