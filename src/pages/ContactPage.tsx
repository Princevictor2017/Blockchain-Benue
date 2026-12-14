import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  LoadingProgressBar,
  LoadingSpinner,
  Reveal,
} from '../components/MotionPrimitives';

type EnquiryType =
  | 'Join Community'
  | 'Partnership & Collaboration'
  | 'Speaker / Workshop Proposal'
  | 'General Enquiry';

const ENQUIRY_TYPES: EnquiryType[] = [
  'Join Community',
  'Partnership & Collaboration',
  'Speaker / Workshop Proposal',
  'General Enquiry',
];

const TRACK_INTERESTS = [
  'Blockchain Fundamentals & Onboarding',
  'Smart Contracts & Developer Track',
  'Content, Writing & Community',
  'Design & Product',
  'Ecosystem Collaboration / Sponsorship',
];

export function ContactPage() {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Join Community');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [interestTrack, setInterestTrack] = useState(TRACK_INTERESTS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    enquiryType: string;
    fullName: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please share a short message (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiryType,
          fullName: trimmedName,
          email: trimmedEmail,
          organization: organization.trim(),
          interestTrack,
          message: trimmedMessage,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setErrorMsg(data.error || 'Unable to submit right now. Please try again.');
        return;
      }

      setSubmittedRecord({
        id: data.id || 'BB-REQ',
        enquiryType,
        fullName: trimmedName,
      });
      setFullName('');
      setEmail('');
      setOrganization('');
      setMessage('');
    } catch {
      setErrorMsg('Network error submitting your request. Please try again shortly.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-20 border-b border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
            Contact &amp; Get Involved
          </p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-neutral-950 dark:text-white max-w-3xl leading-[1.08] text-balance">
            Join the community or collaborate with Blockchain Benue.
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl">
            Reach out to join our next meetup in Benue State, propose a developer workshop, volunteer, or discuss ecosystem partnerships.
          </p>
        </Reveal>
      </section>

      {/* Main Content */}
      <section id="contact-form" className="bg-white dark:bg-black py-16 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
                Official Community Channels
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Connect directly through our active community channels on X and WhatsApp, or send a formal enquiry using the form.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-6">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    Location
                  </p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white">
                    {SITE_CONFIG.contactPlaceholders.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    Email Address
                  </p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white break-all">
                    {SITE_CONFIG.contactPlaceholders.email}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 space-y-3">
                <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  Active Community Links
                </p>
                <div className="flex flex-col gap-2.5">
                  <a
                    href={SITE_CONFIG.socialLinks.x.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-md text-sm font-semibold text-neutral-900 dark:text-white transition-all"
                  >
                    <span>X: {SITE_CONFIG.socialLinks.x.handle}</span>
                    <ArrowUpRight
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href={SITE_CONFIG.socialLinks.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 hover:-translate-y-0.5 hover:shadow-md text-sm font-semibold text-neutral-900 dark:text-white transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      {SITE_CONFIG.socialLinks.whatsapp.handle}
                    </span>
                    <ArrowUpRight
                      className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {SITE_CONFIG.independenceStatement}
            </p>
          </Reveal>

          {/* Right Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                  Select Enquiry Category
                </p>
                <div className="flex flex-wrap gap-2">
                  {ENQUIRY_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setEnquiryType(type);
                        setSubmittedRecord(null);
                      }}
                      className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                        enquiryType === type
                          ? 'bg-neutral-950 dark:bg-emerald-600 text-white shadow-sm'
                          : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {submittedRecord ? (
                <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 p-6 space-y-3">
                  <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-200">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <h3 className="font-display font-bold text-lg">Submission Received</h3>
                  </div>
                  <p className="text-sm text-emerald-900 dark:text-emerald-200/90 leading-relaxed">
                    Thank you, {submittedRecord.fullName}. Your{' '}
                    <span className="font-semibold">{submittedRecord.enquiryType}</span> message has been logged cleanly (Reference{' '}
                    <span className="font-mono-nums font-semibold">{submittedRecord.id}</span>).
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-4 py-2 rounded-lg text-xs font-semibold text-emerald-900 dark:text-emerald-100 bg-white dark:bg-black border border-emerald-300 dark:border-emerald-700 hover:bg-emerald-100 dark:hover:bg-neutral-900 cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 px-4 py-3 text-xs font-medium flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-org" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                        Organization / School / Role (Optional)
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="e.g. Student, Developer, Protocol Team"
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-track" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                        Area of Interest
                      </label>
                      <select
                        id="contact-track"
                        value={interestTrack}
                        onChange={(e) => setInterestTrack(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        {TRACK_INTERESTS.map((track) => (
                          <option key={track} value={track}>
                            {track}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how you would like to participate, learn, build, or collaborate..."
                      className="w-full px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-black text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>

                  <LoadingProgressBar active={submitting} />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] disabled:opacity-60 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <LoadingSpinner size="sm" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>Submit Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
