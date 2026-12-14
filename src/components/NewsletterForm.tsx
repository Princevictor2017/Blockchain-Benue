import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { LoadingProgressBar, LoadingSpinner } from './MotionPrimitives';

const TOPICS = [
  'All Updates & Grants',
  'Community Updates',
  'Web3 Grants & Bounties',
] as const;

type NewsletterTopic = (typeof TOPICS)[number];

interface NewsletterFormProps {
  variant?: 'homepage' | 'footer';
  idPrefix?: string;
}

export function NewsletterForm({
  variant = 'homepage',
  idPrefix = 'nl',
}: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<NewsletterTopic>('All Updates & Grants');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState<{
    email: string;
    topic: string;
    alreadySubscribed: boolean;
  } | null>(null);

  const isDark = variant === 'footer';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed, topic }),
      });
      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(data.error || 'Could not subscribe right now. Please try again.');
        return;
      }

      setSuccessData({
        email: trimmed,
        topic: data.topic || topic,
        alreadySubscribed: Boolean(data.alreadySubscribed),
      });
      setEmail('');
    } catch {
      setErrorMsg('Network error. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  if (successData) {
    return (
      <div
        className={`rounded-xl p-4 space-y-2 border ${
          isDark
            ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-100'
            : 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-700/50 text-emerald-950 dark:text-emerald-100'
        }`}
      >
        <div className="flex items-center gap-2 font-semibold text-sm">
          <CheckCircle2
            className={`w-4 h-4 shrink-0 ${
              isDark ? 'text-emerald-400' : 'text-emerald-600 dark:text-emerald-400'
            }`}
            aria-hidden="true"
          />
          <span>
            {successData.alreadySubscribed
              ? 'Subscription Preferences Updated'
              : 'Subscribed to Blockchain Benue Updates'}
          </span>
        </div>
        <p
          className={`text-xs leading-relaxed ${
            isDark ? 'text-emerald-200/90' : 'text-emerald-800 dark:text-emerald-200'
          }`}
        >
          {successData.email} is set to receive{' '}
          <span className="font-semibold">{successData.topic}</span>.
        </p>
        <button
          type="button"
          onClick={() => setSuccessData(null)}
          className={`text-xs font-semibold underline underline-offset-2 cursor-pointer ${
            isDark
              ? 'text-emerald-300 hover:text-white'
              : 'text-emerald-700 dark:text-emerald-300 hover:text-emerald-950 dark:hover:text-white'
          }`}
        >
          Subscribe another email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3" noValidate>
      <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Subscription focus">
        {TOPICS.map((item) => {
          const active = topic === item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setTopic(item)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                isDark
                  ? active
                    ? 'bg-emerald-500 text-black font-semibold shadow-sm'
                    : 'bg-white/10 text-neutral-300 hover:bg-white/15'
                  : active
                  ? 'bg-black dark:bg-emerald-600 text-white shadow-sm'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Email address for community updates and Web3 grants
          </label>
          <Mail
            className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-400"
            aria-hidden="true"
          />
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className={`w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-colors focus:outline-none focus:ring-2 ${
              isDark
                ? 'bg-white/10 border border-white/15 text-white placeholder:text-neutral-400 focus:ring-emerald-400'
                : 'bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 text-neutral-950 dark:text-neutral-100 placeholder:text-neutral-400 focus:ring-emerald-600'
            }`}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] disabled:opacity-60 transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0"
        >
          {submitting ? (
            <>
              <LoadingSpinner size="sm" />
              <span>Subscribing...</span>
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>

      <LoadingProgressBar active={submitting} />

      {errorMsg && (
        <p
          role="alert"
          className={`flex items-center gap-1.5 text-xs font-medium ${
            isDark ? 'text-rose-300' : 'text-rose-600 dark:text-rose-400'
          }`}
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </p>
      )}
    </form>
  );
}
