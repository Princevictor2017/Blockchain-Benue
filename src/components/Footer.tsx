import React from 'react';
import { ArrowUpRight, Heart, Mail, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';
import { NewsletterForm } from './NewsletterForm';
import { useRouter } from './RouterContext';

export function Footer() {
  const { navigate } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-neutral-300 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Mission Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="inline-block bg-black rounded-xl p-3 ring-1 ring-emerald-500/30 hover:ring-emerald-400/70 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              aria-label="Blockchain Benue Home"
            >
              <img
                src={SITE_CONFIG.logoSrc}
                alt="Blockchain Benue Official Logo"
                className="h-14 w-auto object-cover object-center scale-[1.12]"
                referrerPolicy="no-referrer"
              />
            </a>
            <p className="text-sm leading-relaxed text-neutral-300 max-w-sm">
              A growing Web3, blockchain education, and builder community connecting talent in Benue State, Nigeria with practical skills and global opportunities.
            </p>
            <p className="text-xs leading-relaxed text-neutral-400 max-w-sm">
              {SITE_CONFIG.independenceStatement}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', page: 'home' as const },
                { label: 'About Us', page: 'about' as const },
                { label: 'Ecosystem', page: 'ecosystem' as const },
                { label: 'Community', page: 'community' as const },
                { label: 'Events', page: 'events' as const },
                { label: 'Opportunities Hub', page: 'opportunities' as const },
                { label: 'Contact', page: 'contact' as const },
              ].map((item) => (
                <li key={item.page}>
                  <a
                    href={`/${item.page === 'home' ? '' : item.page}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(item.page);
                    }}
                    className="inline-block text-neutral-300 hover:text-emerald-400 transition-colors link-glide"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Community Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Community
            </h3>
            <div className="space-y-3 text-sm text-neutral-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_CONFIG.contactPlaceholders.location}</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="break-all text-xs">{SITE_CONFIG.contactPlaceholders.email}</span>
              </div>
            </div>

            <div className="pt-1 flex flex-col gap-2.5 text-sm">
              <a
                href={SITE_CONFIG.socialLinks.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-emerald-400 hover:text-white transition-colors font-medium"
              >
                <span className="link-glide">{SITE_CONFIG.socialLinks.x.handle} on X</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={SITE_CONFIG.socialLinks.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-emerald-400 hover:text-white transition-colors font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="link-glide">WhatsApp Community</span>
                <ArrowUpRight
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Interactive Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white tracking-wide">
              Community Updates &amp; Web3 Grants Newsletter
            </h3>
            <p className="text-xs leading-relaxed text-neutral-300">
              Receive verified announcements on upcoming Makurdi workshops, developer bounties, and ecosystem grant rounds.
            </p>
            <NewsletterForm variant="footer" idPrefix="footer-nl" />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-400">
          <p>© {year} Blockchain Benue. Independent Web3 Community Initiative.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Built with</span>
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.24, 1, 1.15, 1] }
              }
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex text-emerald-400"
              aria-hidden="true"
            >
              <Heart className="w-3.5 h-3.5 fill-emerald-400" />
            </motion.span>
            <span>for builders across Benue State, Nigeria</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
