import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface ContactSubmission {
  id: string;
  enquiryType: string;
  fullName: string;
  email: string;
  organization: string;
  interestTrack: string;
  message: string;
  submittedAt: string;
}

const submissions: ContactSubmission[] = [];
interface NewsletterSubscription {
  id: string;
  email: string;
  topic: string;
  subscribedAt: string;
}
const newsletterSubscriptions: NewsletterSubscription[] = [];
const ALLOWED_TOPICS = new Set([
  'All Updates & Grants',
  'Community Updates',
  'Web3 Grants & Bounties',
]);

const ALLOWED_ENQUIRY_TYPES = new Set([
  'Join Community',
  'Partnership & Collaboration',
  'Speaker / Workshop Proposal',
  'General Enquiry',
]);

async function createServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/newsletter', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const topic =
      typeof body.topic === 'string' && ALLOWED_TOPICS.has(body.topic)
        ? body.topic
        : 'All Updates & Grants';

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      res.status(400).json({ error: 'Please enter a valid email address.' });
      return;
    }

    const existing = newsletterSubscriptions.find((sub) => sub.email === email);
    if (existing) {
      existing.topic = topic;
      res.status(200).json({
        ok: true,
        alreadySubscribed: true,
        id: existing.id,
        topic: existing.topic,
      });
      return;
    }

    const subscription: NewsletterSubscription = {
      id: `SUB-${Date.now().toString(36).toUpperCase()}`,
      email,
      topic,
      subscribedAt: new Date().toISOString(),
    };

    newsletterSubscriptions.push(subscription);
    if (newsletterSubscriptions.length > 1000) {
      newsletterSubscriptions.shift();
    }

    res.status(201).json({
      ok: true,
      alreadySubscribed: false,
      id: subscription.id,
      topic: subscription.topic,
      subscribedAt: subscription.subscribedAt,
    });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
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
      res.status(400).json({ error: 'Please provide a valid full name (2–120 characters).' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({ error: 'Please provide a message between 10 and 3000 characters.' });
      return;
    }

    const record: ContactSubmission = {
      id: `BB-${Date.now().toString(36).toUpperCase()}`,
      enquiryType,
      fullName,
      email,
      organization: organization.slice(0, 160),
      interestTrack: interestTrack.slice(0, 160),
      message,
      submittedAt: new Date().toISOString(),
    };

    submissions.push(record);
    if (submissions.length > 500) {
      submissions.shift();
    }

    res.status(201).json({
      ok: true,
      id: record.id,
      submittedAt: record.submittedAt,
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Blockchain Benue server running on http://0.0.0.0:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
