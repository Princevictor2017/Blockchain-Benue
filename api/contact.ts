import type { IncomingMessage, ServerResponse } from 'node:http';

interface VercelIncomingMessage extends IncomingMessage {
  body?: unknown;
}

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Join Community',
  'Partnership & Collaboration',
  'Speaker / Workshop Proposal',
  'General Enquiry',
]);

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

  const enquiryType =
    typeof body.enquiryType === 'string' && ALLOWED_ENQUIRY_TYPES.has(body.enquiryType)
      ? body.enquiryType
      : 'General Enquiry';
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const organization = typeof body.organization === 'string' ? body.organization.trim() : '';
  const interestTrack = typeof body.interestTrack === 'string' ? body.interestTrack.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 120) {
    sendJson(res, 400, { error: 'Please provide a valid full name (2–120 characters).' });
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    sendJson(res, 400, { error: 'Please provide a valid email address.' });
    return;
  }

  if (message.length < 10 || message.length > 3000) {
    sendJson(res, 400, { error: 'Please provide a message between 10 and 3000 characters.' });
    return;
  }

  const record = {
    id: `BB-${Date.now().toString(36).toUpperCase()}`,
    enquiryType,
    fullName,
    email,
    organization: organization.slice(0, 160),
    interestTrack: interestTrack.slice(0, 160),
    message,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.SUBMISSION_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'contact_enquiry', ...record }),
      });
    } catch {
      // Do not fail user submission if optional webhook forwarding fails
    }
  }

  sendJson(res, 201, {
    ok: true,
    id: record.id,
    submittedAt: record.submittedAt,
  });
}
