import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import { COMMUNITY_EVENTS, EventStatus } from '../data/events';
import {
  HeartPulseButton,
  Reveal,
  SafeImage,
  ScaleReveal,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { LightboxModal } from '../components/LightboxModal';
import { CommunityPhoto } from '../data/community';
import { useRouter } from '../components/RouterContext';

export function EventsPage() {
  const { navigate } = useRouter();
  const [filter, setFilter] = useState<'all' | EventStatus>('all');

  const filteredEvents =
    filter === 'all' ? COMMUNITY_EVENTS : COMMUNITY_EVENTS.filter((e) => e.status === filter);

  return (
    <div className="pt-16">
      {/* Header */}
      <section className="bg-light-tint bg-grid-pattern-light py-16 lg:py-20 border-b border-neutral-200/80 dark:border-neutral-800 transition-colors">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              Events &amp; Workshops
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-neutral-950 dark:text-white leading-[1.08] text-balance">
              In-person workshops, developer sessions, and community meetups.
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300">
              Explore documented past community events in Benue State alongside editable schedule slots for upcoming announcements.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all' as const, label: 'All Events' },
              { id: 'past' as const, label: 'Past Events' },
              { id: 'upcoming' as const, label: 'Upcoming Schedule' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-neutral-950 dark:bg-emerald-600 text-white shadow-sm'
                    : 'bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:border-emerald-500 dark:hover:border-emerald-400'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Events List */}
      <section className="bg-white dark:bg-black py-16 lg:py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length > 0 ? (
            <StaggerGrid key={filter} className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredEvents.map((ev) => (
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
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {ev.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{ev.dateLabel}</span>
                      </div>
                      <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white leading-snug">
                        {ev.title}
                      </h2>
                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {ev.summary}
                      </p>
                      <div className="flex items-start gap-2 text-xs text-neutral-500 dark:text-neutral-400 pt-1">
                        <MapPin
                          className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{ev.venue}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-4">
                      <span className="text-xs text-neutral-500 dark:text-neutral-400 truncate">
                        {ev.ecosystemContext}
                      </span>
                      <button
                        type="button"
                        onClick={() => navigate('event-detail', { eventSlug: ev.slug })}
                        className="group/btn inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span className="link-glide">Event details &amp; photos</span>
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
          ) : (
            <ScaleReveal className="max-w-2xl mx-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 p-8 sm:p-10 text-center space-y-4">
              <Calendar
                className="w-9 h-9 text-emerald-600 dark:text-emerald-400 mx-auto"
                aria-hidden="true"
              />
              <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
                Upcoming Event Schedule [Editable Slot]
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed">
                No upcoming dates have been published yet. Confirmed workshops, hackathons, and community meetups in Benue State will appear here once finalized.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('contact')}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer"
                >
                  Get Notified / Partner on an Event
                </button>
                <button
                  type="button"
                  onClick={() => setFilter('past')}
                  className="px-5 py-2.5 rounded-xl text-sm font-semibold text-neutral-800 dark:text-white bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  View Past Events
                </button>
              </div>
            </ScaleReveal>
          )}
        </div>
      </section>
    </div>
  );
}

export function EventDetailPage({ slug }: { slug?: string }) {
  const { navigate } = useRouter();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const event = COMMUNITY_EVENTS.find((e) => e.slug === slug) ?? COMMUNITY_EVENTS[0];

  const galleryPhotos: CommunityPhoto[] = event.galleryImages.map((src, idx) => ({
    id: `${event.id}-${idx}`,
    src,
    alt: `${event.title} photo ${idx + 1}`,
    caption: `${event.title} — ${event.venue}`,
    eventTag:
      event.id === 'bitget-wallet-makurdi'
        ? 'Bitget Wallet Workshop'
        : event.id === 'sui-makurdi-bencedi'
        ? 'Sui Makurdi Session'
        : event.id === 'story-protocol-onchain-ip'
        ? 'Story Community Meetup'
        : 'Avalanche Team1 Meetup',
    cropClass: src.includes('InShot_20251112_183200907')
      ? 'object-[16%_center] scale-[1.3] origin-left'
      : undefined,
  }));

  return (
    <div className="pt-16">
      <section className="bg-black text-white py-14 lg:py-20 border-b border-neutral-800">
        <Reveal className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <button
            type="button"
            onClick={() => navigate('events')}
            className="group inline-flex items-center gap-2 text-sm font-medium text-emerald-400 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft
              className="w-4 h-4 transition-transform duration-150 group-hover:-translate-x-1"
              aria-hidden="true"
            />
            <span>Back to all events</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-300">
            <span className="font-semibold text-emerald-400">{event.category}</span>
            <span aria-hidden="true">·</span>
            <span>{event.dateLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{event.ecosystemContext}</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight text-white leading-[1.1] text-balance">
            {event.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-neutral-300 pt-1">
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              {event.venue}
            </span>
            <span className="inline-flex items-center gap-2">
              <Users className="w-4 h-4 text-green-400" aria-hidden="true" />
              {event.speakersNote}
            </span>
          </div>
        </Reveal>
      </section>

      <section className="bg-white dark:bg-black py-14 lg:py-20 transition-colors">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <ScaleReveal className="rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-[16/9] bg-neutral-100 dark:bg-neutral-900 shadow-lg">
            <SafeImage
              src={event.coverImage}
              alt={event.title}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </ScaleReveal>

          <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
                Session Overview
              </h2>
              <p className="text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {event.description}
              </p>

              <div className="space-y-3 pt-2">
                <h3 className="font-display font-semibold text-lg text-neutral-950 dark:text-white">
                  Key Session Highlights
                </h3>
                <ul className="space-y-2.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300">
                  {event.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono-nums text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                        0{idx + 1}.
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-6 space-y-4">
                <h3 className="font-display font-bold text-lg text-neutral-950 dark:text-white">
                  Event Record Details
                </h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Status</p>
                    <p className="font-semibold text-neutral-900 dark:text-white">
                      {event.dateLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Venue</p>
                    <p className="font-medium text-neutral-800 dark:text-neutral-200">{event.venue}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Speakers &amp; Facilitators
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">{event.speakersNote}</p>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                      Registration / Status
                    </p>
                    <p className="text-neutral-700 dark:text-neutral-300">{event.registrationNote}</p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => navigate('contact')}
                    className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer"
                  >
                    Host or Partner on Future Sessions
                  </button>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Event Gallery */}
          <div className="space-y-5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
              Event Photos
            </h2>
            <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {galleryPhotos.map((photo, index) => (
                <StaggerItem
                  key={photo.id}
                  className="relative rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-[4/3] bg-neutral-100 dark:bg-neutral-900 hover:shadow-lg transition-shadow"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
                  >
                    <SafeImage
                      src={photo.src}
                      alt={photo.alt}
                      className={`w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300 ${
                        photo.cropClass || ''
                      }`}
                    />
                  </button>
                  <div className="absolute top-2.5 right-2.5 z-10">
                    <HeartPulseButton itemId={photo.id} label={`Appreciate ${photo.alt}`} />
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      <LightboxModal
        photos={galleryPhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </div>
  );
}
