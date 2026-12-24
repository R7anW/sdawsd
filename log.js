import { redis } from './_redis.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const entry = {
    time: new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' }),
    ip: (req.headers['x-forwarded-for'] || 'unknown').split(',')[0].trim(),
    page: String(req.query.page || '').slice(0, 200),
  };

  await redis('LPUSH', 'visits', JSON.stringify(entry));
  await redis('LTRIM', 'visits', 0, 999); // keep the newest 1000
  res.status(204).end();
}
