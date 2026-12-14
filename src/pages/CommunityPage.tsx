import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { COMMUNITY_PHOTOS, CommunityPhoto } from '../data/community';
import { SITE_CONFIG } from '../data/siteConfig';
import { CORE_TEAM } from '../data/team';
import {
  AnimatedCounter,
  HeartPulseButton,
  Reveal,
  SafeImage,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { LightboxModal } from '../components/LightboxModal';
import { useRouter } from '../components/RouterContext';

const GALLERY_FILTERS: ('All Photos' | CommunityPhoto['eventTag'])[] = [
  'All Photos',
  'Sui Makurdi Session',
  'Bitget Wallet Workshop',
  'Story Community Meetup',
  'Avalanche Team1 Meetup',
];

export function CommunityPage() {
  const { navigate } = useRouter();
  const [activeFilter, setActiveFilter] = useState<'All Photos' | CommunityPhoto['eventTag']>(
    'All Photos'
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeFilter === 'All Photos'
      ? COMMUNITY_PHOTOS
      : COMMUNITY_PHOTOS.filter((p) => p.eventTag === activeFilter);

  return (
    <div className="pt-16">
      {/* Header & Verified Count-Up Community Stats */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-20 border-b border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                Community &amp; Gallery
              </p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-neutral-950 dark:text-white leading-[1.08] text-balance">
                Inside our workshops, meetups, and builder gatherings across Benue.
              </h1>
              <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl">
                Every photograph below captures real sessions hosted with learners, developers, creators, and ecosystem contributors in Makurdi, Benue State.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={SITE_CONFIG.socialLinks.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Join WhatsApp
              </a>
              <a
                href={SITE_CONFIG.socialLinks.x.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-neutral-900 dark:text-white bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400 hover:-translate-y-0.5 transition-all whitespace-nowrap"
              >
                <span>{SITE_CONFIG.socialLinks.x.handle}</span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* Count-up from 0 Community Numbers */}
          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-3 gap-5">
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
                  className="bg-white dark:bg-neutral-950 rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 shadow-xs hover:shadow-xl hover:border-emerald-400 dark:hover:border-emerald-600/70 transition-all"
                >
                  <div className={`h-1 w-12 rounded-full bg-gradient-to-r ${barColor} mb-4`} />
                  <div className="text-3xl sm:text-4xl font-bold text-neutral-950 dark:text-white tracking-tight">
                    <AnimatedCounter value={stat.numericValue} suffix={stat.suffix} />
                  </div>
                  <p className="font-display font-semibold text-base text-neutral-900 dark:text-neutral-100 mt-1.5">
                    {stat.label}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                    {stat.detail}
                  </p>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Filterable Photo Gallery */}
      <section className="bg-white dark:bg-black py-16 lg:py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_FILTERS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setActiveFilter(tag);
                    setLightboxIndex(null);
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    activeFilter === tag
                      ? 'bg-neutral-950 dark:bg-emerald-600 text-white shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
            <span className="font-mono-nums text-xs text-neutral-500 dark:text-neutral-400">
              Showing {visiblePhotos.length} photos
            </span>
          </div>

          <StaggerGrid key={activeFilter} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePhotos.map((photo, index) => (
              <StaggerItem
                key={photo.id}
                className="group relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 aspect-[4/3] hover:shadow-xl hover:shadow-emerald-950/10 dark:hover:shadow-black/60 transition-all duration-200"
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
                  <div className="absolute bottom-0 inset-x-0 p-4 pointer-events-none">
                    <p className="text-xs font-medium text-emerald-300">{photo.eventTag}</p>
                    <p className="text-xs sm:text-sm text-white mt-1 line-clamp-2">{photo.caption}</p>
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

      {/* Core Team Directory */}
      <section className="bg-neutral-50 dark:bg-neutral-950 py-16 lg:py-20 border-t border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="space-y-2 max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Core Team
            </p>
            <h2 className="font-display font-bold text-3xl tracking-tight text-neutral-950 dark:text-white text-balance">
              Meet the Blockchain Benue Core Team
            </h2>
            <p className="text-sm text-neutral-600 dark:text-neutral-300">
              Five core team members organizing workshops, community growth, developer education, and ecosystem collaborations across Benue State.
            </p>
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

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Apply to Volunteer or Contribute</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={visiblePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
