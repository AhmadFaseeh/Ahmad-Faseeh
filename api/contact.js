import { sendContactEmail } from '../server/sendContact.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
    await sendContactEmail(body, process.env);
    return res.status(200).json({ ok: true });
  } catch (error) {
    const status = error.status || 500;
    const message = status === 500
      ? 'Could not send the message. Please email directly.'
      : error.message;
    return res.status(status).json({ error: message });
  }
}
