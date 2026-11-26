import nodemailer from 'nodemailer';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function validateContact({ name, email, message }) {
  const cleanName = String(name || '').replace(/[\r\n]/g, ' ').trim();
  const cleanEmail = String(email || '').replace(/[\r\n]/g, '').trim();
  const cleanMessage = String(message || '').trim();

  if (cleanName.length < 2 || cleanName.length > 80) {
    return { error: 'Please enter your name (2–80 characters).' };
  }
  if (!EMAIL_RE.test(cleanEmail) || cleanEmail.length > 120) {
    return { error: 'Please enter a valid email address.' };
  }
  if (cleanMessage.length < 10 || cleanMessage.length > 4000) {
    return { error: 'Message should be between 10 and 4000 characters.' };
  }

  return { value: { name: cleanName, email: cleanEmail, message: cleanMessage } };
}

export async function sendContactEmail(payload, env) {
  const checked = validateContact(payload);
  if (checked.error) {
    const error = new Error(checked.error);
    error.status = 400;
    throw error;
  }

  const host = env.SMTP_HOST;
  const user = env.SMTP_USER;
  const pass = env.SMTP_PASS;
  const port = Number(env.SMTP_PORT || 587);
  const to = env.CONTACT_TO || user;

  if (!host || !user || !pass) {
    const error = new Error('Mail server is not configured.');
    error.status = 503;
    throw error;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const { name, email, message } = checked.value;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to,
    replyTo: `"${name}" <${email}>`,
    subject: `Portfolio inquiry from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p>
<p><strong>Email:</strong> ${escapeHtml(email)}</p>
<p>${escapeHtml(message).replace(/\n/g, '<br>')}</p>`,
  });
}
