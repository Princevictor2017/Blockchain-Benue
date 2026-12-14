import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import {
  Reveal,
  SafeImage,
  ScaleReveal,
  StaggerGrid,
  StaggerItem,
  StoryChapter,
  StoryTimeline,
} from '../components/MotionPrimitives';
import { useRouter } from '../components/RouterContext';

const STORY_CHAPTERS: StoryChapter[] = [
  {
    step: 'Chapter 01',
    title: 'Grassroots Web3 Discovery in Makurdi',
    description:
      'Introducing students, creatives, and curious residents across Benue State to foundational blockchain concepts, self-custody wallets, and digital safety.',
    accent: 'from-emerald-600 to-green-500',
  },
  {
    step: 'Chapter 02',
    title: 'Hands-On Wallets, Tools & Workshops',
    description:
      'Running practical physical workshops at venues like Window on America and BENCEDI so learners move beyond theory to using real Web3 tools.',
    accent: 'from-green-600 to-emerald-400',
  },
  {
    step: 'Chapter 03',
    title: 'Ecosystem & Developer Meetups',
    description:
      'Hosting technical sessions and buildathon meetups featuring builders from Solana, Avalanche, Bitget Wallet, Story Protocol, Sui, Allscale, SkilMony, and BlockMasters Academy.',
    accent: 'from-emerald-500 to-green-600',
  },
  {
    step: 'Chapter 04',
    title: 'Connecting Local Talent to Global Opportunity',
    description:
      'Bridging builders, writers, and designers in Benue with verified international bounty boards, hackathons, grants, and remote Web3 careers.',
    accent: 'from-neutral-900 to-emerald-500',
  },
];

export function AboutPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Page Header */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-24 border-b border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              About Blockchain Benue
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-neutral-950 dark:text-white leading-[1.08] text-balance">
              Empowering local talent in Benue State to participate globally in Web3.
            </h1>
            <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Blockchain Benue is an independent, community-led Web3 and technology initiative dedicated to education, developer onboarding, creative participation, and real ecosystem growth across Benue State, Nigeria.
            </p>
            <div className="rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-4 flex items-start gap-3">
              <ShieldCheck
                className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {SITE_CONFIG.independenceStatement}
              </p>
            </div>
          </Reveal>

          <ScaleReveal delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-lg aspect-[16/10] bg-neutral-100 dark:bg-neutral-900">
              <SafeImage
                src="/assets/aistudio/photo-output_5_86abf373.jpeg"
                alt="Blockchain Benue community attendees at Window on America Makurdi"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </ScaleReveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white dark:bg-black py-16 lg:py-24 transition-colors">
        <StaggerGrid className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <StaggerItem className="rounded-2xl bg-neutral-950 text-white p-8 sm:p-10 space-y-4 border border-neutral-800 hover:border-emerald-500/50 hover:shadow-xl transition-all">
            <p className="text-sm font-semibold text-emerald-400">Our Mission</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-balance">
              Practical education, builder skills, and access to global opportunity.
            </h2>
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              {SITE_CONFIG.mission}
            </p>
          </StaggerItem>

          <StaggerItem className="rounded-2xl bg-gradient-to-br from-emerald-700 via-emerald-600 to-green-600 text-white p-8 sm:p-10 space-y-4 shadow-lg hover:shadow-xl transition-shadow">
            <p className="text-sm font-semibold text-emerald-100">Our Vision</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl leading-snug text-balance">
              Positioning Benue as a recognized contributor to Web3 innovation.
            </h2>
            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
              {SITE_CONFIG.vision}
            </p>
          </StaggerItem>
        </StaggerGrid>
      </section>

      {/* Storytelling Progression Timeline */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-24 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Our Community Journey
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
              How Blockchain Benue turns local curiosity into ecosystem impact.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
              Every meetup and technical session builds step-by-step momentum—moving members from onboarding fundamentals into active global contribution.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <StoryTimeline chapters={STORY_CHAPTERS} />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-neutral-50 dark:bg-neutral-950 py-16 lg:py-24 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Core Values
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-neutral-950 dark:text-white text-balance">
              Principles that guide every workshop, meetup, and collaboration.
            </h2>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.coreValues.map((value) => (
              <StaggerItem
                key={value.number}
                className="bg-white dark:bg-black rounded-2xl border border-neutral-200 dark:border-neutral-800 p-7 space-y-3 hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-lg transition-all"
              >
                <span className="font-mono-nums text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  {value.number}
                </span>
                <h3 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
                  {value.title}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {value.description}
                </p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigate('events')}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Explore Past Events</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-neutral-900 dark:text-white bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 hover:border-emerald-500 dark:hover:border-emerald-400 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
