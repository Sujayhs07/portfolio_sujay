import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'server', 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

// Simple in-memory rate limiter (max 8 submissions per IP per 15 minutes)
const rateBuckets = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_PER_WINDOW = 8;

/**
 * Loads key=value pairs from .env / .env.local without requiring external dotenv packages.
 */
export async function loadLocalEnv() {
  for (const filename of ['.env', '.env.local']) {
    try {
      const content = await fs.readFile(path.resolve(process.cwd(), filename), 'utf8');
      for (const rawLine of content.split(/\r?\n/)) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }
    } catch {
      // Optional file
    }
  }
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateBuckets.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    rateBuckets.set(ip, { start: now, count: 1 });
    return true;
  }
  if (entry.count >= MAX_PER_WINDOW) {
    return false;
  }
  entry.count += 1;
  return true;
}

async function readMessagesFile() {
  try {
    const raw = await fs.readFile(MESSAGES_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function saveMessageLocally(record) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const existing = await readMessagesFile();
  existing.unshift(record);
  await fs.writeFile(MESSAGES_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

async function saveToSupabase(record) {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return false;

  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/contact_messages`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      id: record.id,
      name: record.name,
      email: record.email,
      subject: record.subject,
      message: record.message,
      created_at: record.createdAt,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Supabase insert failed (${res.status}): ${detail}`);
  }
  return true;
}

async function sendViaResend(record) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'hssujay24@gmail.com';
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
  if (!apiKey) return false;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: record.email,
      subject: `[Portfolio] ${record.subject || 'New Signal'} — ${record.name}`,
      text: `From: ${record.name} <${record.email}>\nSubject: ${record.subject || 'General'}\nID: ${record.id}\nTime: ${record.createdAt}\n\n${record.message}`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`Resend delivery failed (${res.status}): ${detail}`);
  }
  return true;
}

async function sendToWebhook(record) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;

  const isDiscord =
    webhookUrl.includes('discord.com') || webhookUrl.includes('discordapp.com');
  const isSlack = webhookUrl.includes('hooks.slack.com');

  const summaryText = `**New Portfolio Message**\n**From:** ${record.name} (${record.email})\n**Subject:** ${record.subject || 'General'}\n**Message:**\n${record.message}`;

  const payload = isDiscord
    ? { content: summaryText }
    : isSlack
      ? { text: summaryText.replace(/\*\*/g, '*') }
      : record;

  const res = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Webhook failed (${res.status})`);
  }
  return true;
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 32 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export async function handleContactRequest(req, res) {
  await loadLocalEnv();

  const method = (req.method || 'GET').toUpperCase();
  const urlObj = new URL(req.url || '/api/contact', 'http://localhost');

  if (method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  // GET /api/contact?key=<ADMIN_KEY> -> inspect locally stored inbox messages
  if (method === 'GET') {
    const adminKey = process.env.ADMIN_KEY?.trim();
    const providedKey = urlObj.searchParams.get('key') || req.headers['x-admin-key'];
    const host = String(req.headers.host || '');
    const isLocalHost = host.startsWith('localhost') || host.startsWith('127.0.0.1');

    if (adminKey && providedKey !== adminKey) {
      sendJson(res, 401, { ok: false, error: 'Unauthorized. Pass ?key=ADMIN_KEY.' });
      return;
    }
    if (!adminKey && !isLocalHost) {
      sendJson(res, 403, { ok: false, error: 'Set ADMIN_KEY to view messages remotely.' });
      return;
    }

    const messages = await readMessagesFile();
    sendJson(res, 200, {
      ok: true,
      count: messages.length,
      storageFile: 'server/data/messages.json',
      messages,
    });
    return;
  }

  if (method !== 'POST') {
    sendJson(res, 405, { ok: false, error: 'Method not allowed' });
    return;
  }

  const ip =
    String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'local';

  if (!checkRateLimit(ip)) {
    sendJson(res, 429, {
      ok: false,
      error: 'Too many messages sent recently. Please wait a few minutes.',
    });
    return;
  }

  let body;
  try {
    body = req.body && typeof req.body === 'object' ? req.body : await readRequestBody(req);
  } catch (err) {
    sendJson(res, 400, { ok: false, error: err instanceof Error ? err.message : 'Invalid request' });
    return;
  }

  // Honeypot anti-spam field
  if (body._gotcha) {
    sendJson(res, 200, { ok: true, id: 'ignored', deliveredVia: ['honeypot'] });
    return;
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim().slice(0, 120) || 'Portfolio Inquiry';
  const message = String(body.message || '').trim();

  if (name.length < 2 || name.length > 100) {
    sendJson(res, 400, { ok: false, error: 'Please enter your name (2–100 characters).' });
    return;
  }
  if (!EMAIL_REGEX.test(email) || email.includes('..') || email.length > 160) {
    sendJson(res, 400, {
      ok: false,
      error: 'Please enter a valid email address only (e.g. name@example.com).',
    });
    return;
  }
  if (message.length < 5 || message.length > 4000) {
    sendJson(res, 400, { ok: false, error: 'Please enter a message (5–4000 characters).' });
    return;
  }

  const record = {
    id: crypto.randomUUID(),
    name,
    email,
    subject,
    message,
    createdAt: new Date().toISOString(),
  };

  const deliveredVia = [];

  try {
    await saveMessageLocally(record);
    deliveredVia.push('local-json');
  } catch (err) {
    console.warn('Local file storage skipped:', err);
  }

  try {
    if (await saveToSupabase(record)) deliveredVia.push('supabase');
    if (await sendViaResend(record)) deliveredVia.push('resend-email');
    if (await sendToWebhook(record)) deliveredVia.push('webhook');
  } catch (err) {
    sendJson(res, 502, {
      ok: false,
      error: err instanceof Error ? err.message : 'Upstream delivery failed.',
    });
    return;
  }

  sendJson(res, 201, {
    ok: true,
    id: record.id,
    createdAt: record.createdAt,
    deliveredVia,
  });
}
