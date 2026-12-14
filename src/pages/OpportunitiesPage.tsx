import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  INITIAL_OPPORTUNITIES,
  OPPORTUNITY_CATEGORIES,
  OPPORTUNITY_DISCLAIMER,
  OpportunityCategory,
  OpportunityPlatform,
} from '../data/opportunities';
import { Reveal, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';

const STORAGE_KEY = 'bb_opportunities_directory_v1';

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function OpportunitiesPage() {
  const [platforms, setPlatforms] = useState<OpportunityPlatform[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to verified initial dataset
    }
    return INITIAL_OPPORTUNITIES;
  });

  const [selectedCategory, setSelectedCategory] = useState<OpportunityCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [manageOpen, setManageOpen] = useState(false);

  // Add-listing CMS form state
  const [newName, setNewName] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<OpportunityCategory, 'All'>>('Learning Resources');
  const [newSummary, setNewSummary] = useState('');
  const [newBestFor, setNewBestFor] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(platforms));
    } catch {
      // Ignore storage quota issues
    }
  }, [platforms]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPlatforms = platforms.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.categories.includes(selectedCategory);
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.bestFor.toLowerCase().includes(normalizedQuery) ||
      item.categories.some((c) => c.toLowerCase().includes(normalizedQuery));
    return matchesCategory && matchesSearch;
  });

  const featuredPlatforms = platforms.filter((p) => p.featured);

  const handleAddPlatform = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    const trimmedName = newName.trim();
    const trimmedUrl = newUrl.trim();
    const trimmedSummary = newSummary.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter a valid platform name.');
      return;
    }
    if (!isSafeHttpUrl(trimmedUrl)) {
      setFormError('Please enter a valid https:// or http:// URL.');
      return;
    }
    if (trimmedSummary.length < 12) {
      setFormError('Please provide a brief description (at least 12 characters).');
      return;
    }

    const created: OpportunityPlatform = {
      id: `custom-${Date.now()}`,
      name: trimmedName,
      url: trimmedUrl,
      categories: [newCategory],
      summary: trimmedSummary,
      bestFor: newBestFor.trim() || 'Web3 learners, builders, and contributors.',
      featured: false,
      verifiedSource: 'Curated Directory Entry',
    };

    setPlatforms((prev) => [created, ...prev]);
    setNewName('');
    setNewUrl('');
    setNewSummary('');
    setNewBestFor('');
    setManageOpen(false);
  };

  const handleRemoveCustom = (id: string) => {
    setPlatforms((prev) => prev.filter((item) => item.id !== id));
  };

  const handleResetDefaults = () => {
    setPlatforms(INITIAL_OPPORTUNITIES);
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="pt-16">
      {/* Dark Hero */}
      <section className="bg-hero-mesh text-white py-16 lg:py-22">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-3xl">
              <p className="text-sm font-semibold text-emerald-400">Web3 Opportunities Hub</p>
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-white leading-[1.08] text-balance">
                Curated gateways to Web3 bounties, grants, hackathons, and careers.
              </h1>
              <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
                Explore verified external platforms supporting developers, technical writers, designers, open-source teams, and community builders across the global Web3 ecosystem.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setManageOpen((prev) => !prev)}
              className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-white/10 hover:bg-white/18 hover:-translate-y-0.5 border border-white/20 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              {manageOpen ? 'Close Directory Editor' : 'Add Opportunity Platform'}
            </button>
          </div>

          {/* Search Bar */}
          <div className="max-w-xl pt-2">
            <label htmlFor="opportunity-search" className="sr-only">
              Search Web3 opportunity platforms
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="opportunity-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search platforms, bounties, hackathons, grants, or jobs..."
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-neutral-300 focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Expandable CMS-Ready Add Form */}
      <AnimatePresence>
        {manageOpen && (
          <motion.section
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 py-8"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <form
                onSubmit={handleAddPlatform}
                className="bg-white dark:bg-black rounded-2xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 space-y-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <h2 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
                      Add Verified Opportunity Platform
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Saved locally in your browser so organizers can test and expand the hub directory cleanly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setManageOpen(false)}
                    aria-label="Close form"
                    className="p-2 rounded-lg text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {formError && (
                  <div className="rounded-lg bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 px-4 py-2.5 text-xs font-medium flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="opp-name" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Platform Name
                    </label>
                    <input
                      id="opp-name"
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Alchemy University"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="opp-url" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Official Website URL (https://)
                    </label>
                    <input
                      id="opp-url"
                      type="url"
                      required
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="opp-cat" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Primary Category
                    </label>
                    <select
                      id="opp-cat"
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as Exclude<OpportunityCategory, 'All'>)
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    >
                      {OPPORTUNITY_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="opp-best" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                      Best For
                    </label>
                    <input
                      id="opp-best"
                      type="text"
                      value={newBestFor}
                      onChange={(e) => setNewBestFor(e.target.value)}
                      placeholder="e.g. Solidity learners, technical writers"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="opp-summary" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Description
                  </label>
                  <textarea
                    id="opp-summary"
                    required
                    rows={2}
                    value={newSummary}
                    onChange={(e) => setNewSummary(e.target.value)}
                    placeholder="Describe what opportunities members can discover on this official platform..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Reset to verified defaults
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer"
                  >
                    Add to Directory
                  </button>
                </div>
              </form>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Main Directory */}
      <section className="bg-white dark:bg-black py-14 lg:py-20 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Filter Buttons */}
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display font-bold text-lg text-neutral-950 dark:text-white">
                Filter by Category
              </h2>
              <span className="font-mono-nums text-xs text-neutral-500 dark:text-neutral-400">
                {filteredPlatforms.length} listing{filteredPlatforms.length === 1 ? '' : 's'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {OPPORTUNITY_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                    selectedCategory === category
                      ? 'bg-neutral-950 dark:bg-emerald-600 text-white shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Filtered Grid */}
          {filteredPlatforms.length > 0 ? (
            <StaggerGrid
              key={`${selectedCategory}:${normalizedQuery}`}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredPlatforms.map((item) => {
                const isCustom = item.id.startsWith('custom-');
                return (
                  <StaggerItem
                    key={item.id}
                    className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 flex flex-col justify-between hover:border-emerald-500 dark:hover:border-emerald-500/70 hover:shadow-xl hover:shadow-emerald-950/5 dark:hover:shadow-black/50 transition-all duration-200"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                          {item.featured && (
                            <Star
                              className="w-3.5 h-3.5 text-emerald-500 fill-emerald-500"
                              aria-hidden="true"
                            />
                          )}
                          {item.verifiedSource}
                        </span>
                        {isCustom && (
                          <button
                            type="button"
                            onClick={() => handleRemoveCustom(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="text-neutral-400 hover:text-rose-600 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      <h3 className="font-display font-bold text-2xl text-neutral-950 dark:text-white">
                        {item.name}
                      </h3>

                      <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                        {item.categories.join(' · ')}
                      </p>

                      <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="pt-2">
                        <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                          Best for:
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mt-0.5">
                          {item.bestFor}
                        </p>
                      </div>
                    </div>

                    <div className="pt-5 mt-5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                      <span className="text-xs text-neutral-400 truncate">
                        {item.url.replace(/^https?:\/\//, '')}
                      </span>
                      {isSafeHttpUrl(item.url) && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-white bg-neutral-950 dark:bg-emerald-600 hover:bg-emerald-600 dark:hover:bg-emerald-500 hover:-translate-y-0.5 hover:shadow-md transition-all whitespace-nowrap shrink-0"
                        >
                          <span>Open Platform</span>
                          <ExternalLink
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          ) : (
            <Reveal className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 p-10 text-center space-y-4">
              <h3 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
                No verified listings match &ldquo;{selectedCategory}&rdquo; yet
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-lg mx-auto">
                Only explicitly verified platforms are pre-loaded so nothing is fabricated. You can reset your filters or add a curated platform using the button above.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 cursor-pointer"
                >
                  Show All Verified Platforms
                </button>
                <button
                  type="button"
                  onClick={() => setManageOpen(true)}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-neutral-800 dark:text-white bg-white dark:bg-black border border-neutral-300 dark:border-neutral-700 cursor-pointer"
                >
                  Add Platform Entry
                </button>
              </div>
            </Reveal>
          )}

          {/* Featured Summary Strip */}
          {selectedCategory === 'All' && !normalizedQuery && (
            <Reveal className="rounded-2xl bg-light-tint border border-neutral-200 dark:border-neutral-800 p-7 space-y-4">
              <h2 className="font-display font-bold text-xl text-neutral-950 dark:text-white">
                Featured Starting Points ({featuredPlatforms.length})
              </h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-300 max-w-3xl">
                New to earning and building in Web3? Start with Superteam Earn for bounties, DoraHacks and Gitcoin for hackathons and open-source grants, Superteam for community programs, and Web3.career for remote job openings.
              </p>
            </Reveal>
          )}

          {/* Mandatory Safety & Non-Endorsement Disclaimer */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 p-6 flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-xs font-bold text-neutral-950 dark:text-white">
                Platform Verification &amp; Responsibility Disclaimer
              </h3>
              <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                {OPPORTUNITY_DISCLAIMER}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
