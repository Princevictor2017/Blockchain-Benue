import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelIncomingMessage extends IncomingMessage {
  body?: unknown;
}

const ALLOWED_TOPICS = new Set([
  'All Updates & Grants',
  'Community Updates',
  'Web3 Grants & Bounties',
]);

// Warm-instance deduplication cache (best-effort across serverless invocations)
const recentEmails = new Map<string, { id: string; topic: string; subscribedAt: string }>();

function sendJson(res: ServerResponse, statusCode: number, payload: unknown) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req: VercelIncomingMessage): Promise<Record<string, unknown> | null> {
  if (req.body !== undefined) {
    if (typeof req.body === 'object' && req.body !== null) {
      return req.body as Record<string, unknown>;
    }
    if (typeof req.body === 'string') {
      try {
        const parsed = JSON.parse(req.body);
        return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : null;
      } catch {
        return null;
      }
    }
    return null;
  }

  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  for await (const chunk of req) {
    const buf = typeof chunk === 'string' ? new TextEncoder().encode(chunk) : (chunk as Uint8Array);
    totalBytes += buf.byteLength;
    if (totalBytes > 100 * 1024) {
      return null;
    }
    chunks.push(buf);
  }

  if (chunks.length === 0) return null;
  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const part of chunks) {
    combined.set(part, offset);
    offset += part.byteLength;
  }

  try {
    const parsed = JSON.parse(new TextDecoder().decode(combined));
    return typeof parsed === 'object' && parsed !== null ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export default async function handler(req: VercelIncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed.' });
    return;
  }

  const body = await readJsonBody(req);
  if (!body) {
    sendJson(res, 400, { error: 'Invalid request payload.' });
    return;
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const topic =
    typeof body.topic === 'string' && ALLOWED_TOPICS.has(body.topic)
      ? body.topic
      : 'All Updates & Grants';

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    sendJson(res, 400, { error: 'Please enter a valid email address.' });
    return;
  }

  const existing = recentEmails.get(email);
  if (existing) {
    existing.topic = topic;
    sendJson(res, 200, {
      ok: true,
      alreadySubscribed: true,
      id: existing.id,
      topic: existing.topic,
    });
    return;
  }

  const subscription = {
    id: `SUB-${Date.now().toString(36).toUpperCase()}`,
    email,
    topic,
    subscribedAt: new Date().toISOString(),
  };

  recentEmails.set(email, subscription);
  if (recentEmails.size > 1000) {
    const firstKey = recentEmails.keys().next().value;
    if (firstKey) recentEmails.delete(firstKey);
  }

  const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter_subscription', ...subscription }),
      });
    } catch {
      // Do not fail user feedback if optional webhook forwarding fails
    }
  }

  sendJson(res, 201, {
    ok: true,
    alreadySubscribed: false,
    id: subscription.id,
    topic: subscription.topic,
    subscribedAt: subscription.subscribedAt,
  });
}
