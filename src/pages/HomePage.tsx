import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { SITE_CONFIG } from '../data/siteConfig';
import { COMMUNITY_EVENTS } from '../data/events';
import { ECOSYSTEM_ENTITIES } from '../data/ecosystem';
import { COMMUNITY_PHOTOS } from '../data/community';
import { INITIAL_OPPORTUNITIES, OPPORTUNITY_DISCLAIMER } from '../data/opportunities';
import { CORE_TEAM } from '../data/team';
import {
  AnimatedCounter,
  BlockchainNetworkVisual,
  HeartPulseButton,
  Reveal,
  SafeImage,
  ScaleReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { LightboxModal } from '../components/LightboxModal';
import { NewsletterForm } from '../components/NewsletterForm';
import { useRouter } from '../components/RouterContext';

export function HomePage() {
  const { navigate } = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [selectedOppFilter, setSelectedOppFilter] = useState<string>('All');

  const previewPhotos = COMMUNITY_PHOTOS.slice(0, 6);
  const quickOppTabs = ['All', 'Developer Bounties', 'Hackathons', 'Grants & Funding', 'Web3 Jobs'];

  const filteredOpps =
    selectedOppFilter === 'All'
      ? INITIAL_OPPORTUNITIES
      : INITIAL_OPPORTUNITIES.filter((opp) =>
          opp.categories.includes(selectedOppFilter as (typeof opp.categories)[number])
        );

  return (
    <div>
      {/* SECTION A: EYE-CATCHING ANIMATED HERO */}
      <section className="relative overflow-hidden bg-hero-mesh text-white pt-28 pb-20 lg:pt-32 lg:pb-24">
        <div className="absolute inset-0 bg-grid-pattern-dark opacity-70 pointer-events-none" />

        {/* Subtle ambient glowing gradient orbs */}
        {!prefersReducedMotion && (
          <>
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.22, 0.38, 0.22], scale: [1, 1.08, 1] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-24 -left-20 w-96 h-96 rounded-full bg-emerald-500/25 blur-3xl pointer-events-none"
            />
            <motion.div
              aria-hidden="true"
              animate={{ opacity: [0.18, 0.34, 0.18], scale: [1, 1.1, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
              className="absolute -bottom-24 right-1/4 w-[420px] h-[420px] rounded-full bg-green-500/20 blur-3xl pointer-events-none"
            />
          </>
        )}

        <BlockchainNetworkVisual className="absolute -right-12 top-12 w-[520px] opacity-45 hidden lg:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center space-y-6"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-emerald-400"
              >
                <span>Benue State, Nigeria</span>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="text-neutral-300">Blockchain &amp; Web3 Innovation Community</span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-extrabold text-[clamp(2.25rem,4.4vw,3.85rem)] leading-[1.06] tracking-tight text-white text-balance"
              >
                Building the Web3 Future from{' '}
                <span className="bg-gradient-to-r from-emerald-300 via-green-400 to-emerald-500 bg-clip-text text-transparent">
                  Benue to the World.
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-xl"
              >
                Blockchain Benue connects learners, software developers, creators, and ecosystem builders across Benue State with practical blockchain education, hands-on meetups, and global Web3 opportunities.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 pt-2"
              >
                <button
                  type="button"
                  onClick={() => navigate('opportunities')}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-emerald-600 via-green-600 to-emerald-500 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 active:scale-[0.98] shadow-lg shadow-black/50 transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Explore Opportunities</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/18 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/30 active:scale-[0.98] border border-white/20 transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  Join Community
                </button>
              </motion.div>
            </motion.div>

            {/* Right Authentic Visual Showcase */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col gap-4"
            >
              <div className="group relative rounded-2xl overflow-hidden border border-white/15 bg-neutral-950 aspect-[16/10] lg:flex-1 lg:min-h-[340px] shadow-2xl hover:border-emerald-400/50 transition-colors">
                <SafeImage
                  src="/assets/aistudio/_DSC1635_2c84d8af.jpg"
                  alt="Over fifty Blockchain Benue community attendees gathered outside BENCEDI in Makurdi"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-emerald-300">
                    Makurdi, Benue State · Community Bootcamp
                  </p>
                  <p className="text-sm sm:text-base font-semibold text-white mt-1">
                    Builders, students, and creators gathering in person to learn and ship in Web3.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="group relative rounded-xl overflow-hidden border border-white/15 aspect-[16/9] shadow-lg hover:border-emerald-400/40 transition-colors"
                >
                  <SafeImage
                    src="/assets/aistudio/photo-output_5_86abf373.jpeg"
                    alt="Bitget Wallet and Blockchain Benue workshop at Window on America Makurdi"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-medium text-white">
                    Bitget Wallet Workshop
                  </span>
                </motion.div>
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  transition={{ duration: 0.18 }}
                  className="group relative rounded-xl overflow-hidden border border-white/15 aspect-[16/9] shadow-lg hover:border-emerald-400/40 transition-colors"
                >
                  <SafeImage
                    src="/assets/aistudio/InShot_20251112_183346807_33f031b2.jpg"
                    alt="Story Community and Blockchain Benue meetup participants"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 text-xs font-medium text-white">
                    Story On-Chain IP Meetup
                  </span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION B & C: ABOUT + VERIFIED IMPACT STATS */}
      <section className="bg-white dark:bg-black py-20 lg:py-24 border-b border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                About Blockchain Benue
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Grassroots blockchain education rooted in community trust.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {SITE_CONFIG.mission}
              </p>
              <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                {SITE_CONFIG.independenceStatement}
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate('about')}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  <span className="link-glide">Read our full mission and values</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </Reveal>

          {/* Verified Impact Stats Row — Animated Count-up from 0 */}
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.verifiedStats.map((stat) => {
              const barColor =
                stat.accent === 'emerald'
                  ? 'from-emerald-600 to-green-500'
                  : stat.accent === 'green'
                  ? 'from-green-600 to-emerald-400'
                  : 'from-emerald-500 to-neutral-900 dark:to-emerald-300';
              return (
                <StaggerItem
                  key={stat.id}
                  className="relative rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-7 overflow-hidden hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-emerald-500/10 hover:border-emerald-400 dark:hover:border-emerald-600 transition-all duration-200"
                >
                  <div className={`h-1 w-16 rounded-full bg-gradient-to-r ${barColor} mb-5`} />
                  <div className="text-4xl sm:text-5xl font-bold text-neutral-950 dark:text-white tracking-tight">
                    <AnimatedCounter value={stat.numericValue} suffix={stat.suffix} />
                  </div>
                  <h3 className="font-display font-semibold text-lg text-neutral-900 dark:text-neutral-100 mt-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">
                    {stat.detail}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION D: WHAT WE DO */}
      <section className="bg-light-tint bg-grid-pattern-light py-20 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                What We Do
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Turning curiosity into technical capability and real opportunity.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('community')}
              className="group self-start md:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-900 dark:text-white bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400 hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>See Community Activity</span>
              <ArrowRight
                className="w-4 h-4 text-emerald-600 dark:text-emerald-400 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.focusAreas.map((area) => (
              <StaggerItem
                key={area.number}
                className="group bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-7 hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-emerald-500/10 transition-all duration-200"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono-nums text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                    {area.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-10 rounded-full bg-gradient-to-r ${area.accent} transition-all duration-200 group-hover:w-14`}
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-neutral-950 dark:text-white leading-snug">
                  {area.title}
                </h3>
                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mt-3">
                  {area.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION E: ECOSYSTEM & PAST COLLABORATIONS */}
      <section className="bg-ecosystem-mesh text-white py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-400">
                Ecosystem &amp; Past Collaborations
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white text-balance">
                Connecting local talent with global protocols and builder networks.
              </h2>
              <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                Through past community workshops, meetups, and educational onboarding sessions, Blockchain Benue has engaged with leading Web3 ecosystems and builder organizations.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('ecosystem')}
              className="group self-start lg:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 hover:-translate-y-0.5 hover:shadow-lg border border-white/20 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Explore Ecosystem Page</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ECOSYSTEM_ENTITIES.map((entity) => (
              <StaggerItem
                key={entity.id}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-6 flex flex-col justify-between hover:bg-white/[0.08] hover:border-emerald-400/45 hover:shadow-xl hover:shadow-black/40 transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${entity.accentGradient} flex items-center justify-center font-display font-bold text-xs tracking-wider text-white shrink-0 shadow-md`}
                    >
                      {entity.monogram}
                    </div>
                    <span className={`text-xs font-medium ${entity.accentText}`}>
                      {entity.relationshipType}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">{entity.name}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">{entity.category}</p>
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed">{entity.description}</p>
                </div>

                {entity.website && (
                  <a
                    href={entity.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                  >
                    <span className="link-glide">Official site</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION F: COMMUNITY IN ACTION GALLERY */}
      <section className="bg-white dark:bg-black py-20 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Community in Action
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Real rooms, real workshops, real momentum in Benue.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('community')}
              className="group self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="link-glide">View full 22-photo archive</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {previewPhotos.map((photo, index) => (
              <StaggerItem
                key={photo.id}
                className="group relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-[4/3] hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-black/60 transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04] ${
                      photo.cropClass || ''
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 inset-x-0 p-5 pointer-events-none">
                    <p className="text-xs font-medium text-emerald-300">{photo.eventTag}</p>
                    <p className="text-sm font-medium text-white mt-1 line-clamp-2">
                      {photo.caption}
                    </p>
                  </div>
                </button>
                <div className="absolute top-3 right-3 z-10">
                  <HeartPulseButton
                    itemId={photo.id}
                    label={`Appreciate ${photo.eventTag} photo`}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION G: LIVE WEB3 OPPORTUNITIES HUB PREVIEW */}
      <section className="bg-gradient-to-b from-neutral-50 via-emerald-50/40 to-white dark:from-neutral-950 dark:via-neutral-950 dark:to-black py-20 lg:py-24 border-y border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Web3 Opportunities Hub
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Verified gateways to bounties, hackathons, grants, and Web3 careers.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                Browse curated third-party platforms directly from our hub—designed to grow continuously as new verified resources are added.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('opportunities')}
              className="group self-start lg:self-auto inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>Open Opportunities Hub</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          {/* Interactive Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {quickOppTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setSelectedOppFilter(tab)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-150 cursor-pointer whitespace-nowrap ${
                  selectedOppFilter === tab
                    ? 'bg-neutral-950 dark:bg-emerald-600 text-white shadow-sm'
                    : 'bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <StaggerGrid key={selectedOppFilter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredOpps.map((opp) => (
              <StaggerItem
                key={opp.id}
                className="bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-black/50 transition-all duration-200"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {opp.verifiedSource}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{opp.categories.join(' · ')}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
                    {opp.name}
                  </h3>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {opp.summary}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate max-w-[180px]">
                    {opp.url.replace(/^https?:\/\//, '')}
                  </span>
                  <a
                    href={opp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors whitespace-nowrap"
                  >
                    <span className="link-glide">Visit Platform</span>
                    <ExternalLink
                      className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed max-w-4xl">
            {OPPORTUNITY_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* SECTION H: OUR EVENTS */}
      <section className="bg-white dark:bg-black py-20 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Our Events
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Workshops and meetups built around hands-on learning.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="group self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="link-glide">Browse all events</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {COMMUNITY_EVENTS.map((ev) => (
              <StaggerItem
                key={ev.id}
                className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden bg-white dark:bg-neutral-950 flex flex-col hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-black/50 transition-all duration-200"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100 dark:bg-neutral-900">
                  <SafeImage
                    src={ev.coverImage}
                    alt={ev.title}
                    className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      ev.coverImageClass || ''
                    }`}
                  />
                  <div className="absolute top-3 right-3 z-10">
                    <HeartPulseButton itemId={`event-${ev.id}`} label={`Appreciate ${ev.title}`} />
                  </div>
                </div>
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                        {ev.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-neutral-400" aria-hidden="true" />
                        {ev.dateLabel}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-neutral-950 dark:text-white leading-snug">
                      {ev.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {ev.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400 truncate">
                      <MapPin
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="truncate">{ev.venue}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('event-detail', { eventSlug: ev.slug })}
                      className="group/btn inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="link-glide">View recap</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION I: CORE TEAM */}
      <section className="bg-neutral-50 dark:bg-neutral-950 py-20 lg:py-24 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Core Team
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Meet the core team driving Blockchain Benue.
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300">
                The five-person team coordinating community education, workshops, developer sessions, and ecosystem outreach across Benue State.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('community')}
              className="group self-start md:self-auto inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="link-glide">View community &amp; gallery</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CORE_TEAM.map((member) => (
              <StaggerItem
                key={member.id}
                className="group bg-white dark:bg-black rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden flex flex-col hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-black/60 transition-all duration-200"
              >
                <div className="aspect-[4/5] overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800">
                  {member.photo ? (
                    <SafeImage
                      src={member.photo}
                      alt={member.photoAlt}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div
                      className="w-full h-full bg-neutral-100 dark:bg-neutral-900"
                      aria-label={member.photoAlt}
                    />
                  )}
                </div>
                <div className="p-4 sm:p-5 space-y-1.5">
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 leading-snug">
                    {member.role}
                  </p>
                  <h3 className="font-display font-bold text-base text-neutral-950 dark:text-white">
                    {member.name}
                  </h3>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* SECTION J: NEWSLETTER SUBSCRIPTION (COMMUNITY UPDATES & WEB3 GRANTS) */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-20 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScaleReveal className="rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-sm hover:shadow-lg transition-shadow p-8 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Community Updates &amp; Web3 Grants
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-neutral-950 dark:text-white text-balance">
                Never miss a meetup, bounty drop, or Web3 grant opportunity.
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                Subscribe to receive curated dispatches on Blockchain Benue sessions, hackathon calls, and verified grant windows straight to your inbox.
              </p>
            </div>

            <div className="lg:col-span-6">
              <NewsletterForm variant="homepage" idPrefix="home-nl" />
            </div>
          </ScaleReveal>
        </div>
      </section>

      {/* SECTION K: FINAL CALL TO ACTION */}
      <section className="bg-cta-mesh text-white py-20 lg:py-24">
        <ScaleReveal className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-sm font-semibold text-emerald-400">Get Involved</p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-tight text-white text-balance">
            Learn, build, and grow with Blockchain Benue.
          </h2>
          <p className="text-base sm:text-lg text-neutral-200 max-w-2xl mx-auto leading-relaxed">
            Whether you are exploring your first Web3 wallet, shipping smart contracts, creating content, or looking to host an educational workshop in Benue State, there is a place for you here.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
            <a
              href={SITE_CONFIG.socialLinks.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-500/30 active:scale-[0.98] shadow-lg transition-all whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Join WhatsApp Community
            </a>
            <a
              href={SITE_CONFIG.socialLinks.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-white/10 hover:bg-white/18 hover:-translate-y-0.5 active:scale-[0.98] border border-white/25 transition-all whitespace-nowrap"
            >
              <span>Follow {SITE_CONFIG.socialLinks.x.handle}</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-emerald-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Partner With Us
            </button>
          </div>
        </ScaleReveal>
      </section>

      <LightboxModal
        photos={previewPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
