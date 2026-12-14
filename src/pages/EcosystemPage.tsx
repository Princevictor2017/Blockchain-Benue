import React from 'react';
import { ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { ECOSYSTEM_ENTITIES } from '../data/ecosystem';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { useRouter } from '../components/RouterContext';

export function EcosystemPage() {
  const { navigate } = useRouter();

  return (
    <div className="pt-16">
      {/* Dark Hero */}
      <section className="bg-ecosystem-mesh text-white py-16 lg:py-24">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <p className="text-sm font-semibold text-emerald-400">Ecosystem &amp; Collaborations</p>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white max-w-3xl leading-[1.08] text-balance">
            Connecting Benue builders with protocols, wallets, and global networks.
          </h1>
          <p className="text-base sm:text-lg text-neutral-300 max-w-2xl leading-relaxed">
            Blockchain Benue hosts community workshops, developer onboarding, and ecosystem awareness activities alongside global and regional Web3 initiatives.
          </p>

          <div className="max-w-3xl rounded-xl bg-white/[0.06] border border-white/15 p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-neutral-200 leading-relaxed">
              Transparency note: Listings below reflect past community event collaborations, workshop sessions, and open ecosystem learning tracks. They do not imply formal legal ownership, exclusive sponsorship, or undisclosed commercial partnerships.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Entities Directory */}
      <section className="bg-white dark:bg-black py-16 lg:py-24 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ECOSYSTEM_ENTITIES.map((entity) => (
              <StaggerItem
                key={entity.id}
                className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-7 flex flex-col justify-between hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-black/50 transition-all duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${entity.accentGradient} flex items-center justify-center font-display font-bold text-xs tracking-wider text-white shadow-md`}
                    >
                      {entity.monogram}
                    </div>
                    <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                      {entity.relationshipType}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
                      {entity.name}
                    </h2>
                    <p className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mt-0.5">
                      {entity.category}
                    </p>
                  </div>
                  <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {entity.description}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                  {entity.website ? (
                    <a
                      href={entity.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 dark:hover:text-emerald-300 transition-colors"
                    >
                      <span className="link-glide">Visit Official Website</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <span className="text-xs text-neutral-400">Community collaboration record</span>
                  )}
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>

          {/* Partner CTA */}
          <Reveal className="rounded-2xl bg-light-tint border border-neutral-200 dark:border-neutral-800 p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-neutral-950 dark:text-white">
                Interested in hosting a developer workshop or ecosystem meetup in Benue?
              </h2>
              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300">
                Reach out to collaborate on technical education, builder onboarding, or community outreach in Benue State.
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('contact')}
              className="group self-start lg:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-600/25 active:scale-[0.98] whitespace-nowrap shrink-0 transition-all cursor-pointer"
            >
              <span>Collaborate With Us</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
