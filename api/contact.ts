import crypto from 'node:crypto';

interface VercelRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: () => void;
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*\.[a-zA-Z]{2,}$/;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const method = (req.method || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (method === 'GET') {
    const supabaseUrl = process.env.SUPABASE_URL?.trim();
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
    const adminKey = process.env.ADMIN_KEY?.trim();
    const providedKey = req.headers['x-admin-key'];

    if (!adminKey || providedKey !== adminKey) {
      res.status(401).json({ ok: false, error: 'Unauthorized. Provide x-admin-key header.' });
      return;
    }

    if (!supabaseUrl || !supabaseKey) {
      res.status(200).json({
        ok: true,
        messages: [],
        note: 'Configure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY to query stored messages.',
      });
      return;
    }

    const dbRes = await fetch(
      `${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_messages?order=created_at.desc&limit=50`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      },
    );
    const rows = await dbRes.json();
    res.status(dbRes.ok ? 200 : 502).json({ ok: dbRes.ok, messages: rows });
    return;
  }

  if (method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed' });
    return;
  }

  const body = (typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}) as Record<
    string,
    unknown
  >;

  if (body._gotcha) {
    res.status(200).json({ ok: true, id: 'ignored', deliveredVia: ['honeypot'] });
    return;
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const subject = String(body.subject || '').trim().slice(0, 120) || 'Portfolio Inquiry';
  const message = String(body.message || '').trim();

  if (name.length < 2 || name.length > 100) {
    res.status(400).json({ ok: false, error: 'Please enter your name (2–100 characters).' });
    return;
  }
  if (!EMAIL_REGEX.test(email) || email.includes('..') || email.length > 160) {
    res.status(400).json({
      ok: false,
      error: 'Please enter a valid email address only (e.g. name@example.com).',
    });
    return;
  }
  if (message.length < 5 || message.length > 4000) {
    res.status(400).json({ ok: false, error: 'Please enter a message (5–4000 characters).' });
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

  const deliveredVia: string[] = [];

  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (supabaseUrl && supabaseKey) {
    const dbRes = await fetch(`${supabaseUrl.replace(/\/$/, '')}/rest/v1/contact_messages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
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
    if (!dbRes.ok) {
      res.status(502).json({ ok: false, error: 'Failed to store message in Supabase.' });
      return;
    }
    deliveredVia.push('supabase');
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'hssujay24@gmail.com';
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Portfolio Contact <onboarding@resend.dev>';
    const mailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${resendKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: record.email,
        subject: `[Portfolio] ${record.subject} — ${record.name}`,
        text: `From: ${record.name} <${record.email}>\nSubject: ${record.subject}\nID: ${record.id}\nTime: ${record.createdAt}\n\n${record.message}`,
      }),
    });
    if (!mailRes.ok) {
      res.status(502).json({ ok: false, error: 'Failed to deliver email via Resend.' });
      return;
    }
    deliveredVia.push('resend-email');
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    const isDiscord =
      webhookUrl.includes('discord.com') || webhookUrl.includes('discordapp.com');
    const isSlack = webhookUrl.includes('hooks.slack.com');
    const summaryText = `**New Portfolio Message**\n**From:** ${record.name} (${record.email})\n**Subject:** ${record.subject}\n**Message:**\n${record.message}`;

    const payload = isDiscord
      ? { content: summaryText }
      : isSlack
        ? { text: summaryText.replace(/\*\*/g, '*') }
        : record;
    const hookRes = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!hookRes.ok) {
      res.status(502).json({ ok: false, error: 'Failed to send webhook notification.' });
      return;
    }
    deliveredVia.push('webhook');
  }

  if (deliveredVia.length === 0) {
    res.status(503).json({
      ok: false,
      error:
        'Cloud delivery is not configured yet. Add RESEND_API_KEY, SUPABASE_URL, or CONTACT_WEBHOOK_URL in Vercel Environment Variables, or email hssujay24@gmail.com directly.',
    });
    return;
  }

  res.status(201).json({
    ok: true,
    id: record.id,
    createdAt: record.createdAt,
    deliveredVia,
  });
}
