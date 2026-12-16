import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import type { MemoryItem, QuickPrompt } from '../types/memory';

interface SearchHeroProps {
  query: string;
  onQueryChange: (value: string) => void;
  onSubmitQuery: (value: string) => void;
  prompts: QuickPrompt[];
  featuredMemories?: MemoryItem[];
  onSelectMemory?: (memory: MemoryItem) => void;
  compact?: boolean;
}

export function SearchHero({
  query,
  onQueryChange,
  onSubmitQuery,
  prompts,
  featuredMemories = [],
  onSelectMemory,
  compact = false,
}: SearchHeroProps) {
  const [frameIndex, setFrameIndex] = useState(0);

  const activeFrame =
    featuredMemories.length > 0
      ? featuredMemories[frameIndex % featuredMemories.length]
      : null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSubmitQuery(query.trim());
    }
  };

  const cycleFrame = (dir: 'prev' | 'next') => {
    if (featuredMemories.length === 0) return;
    setFrameIndex((prev) =>
      dir === 'next'
        ? (prev + 1) % featuredMemories.length
        : (prev - 1 + featuredMemories.length) % featuredMemories.length
    );
  };

  if (compact) {
    return (
      <section className="rounded-xl border border-white/[0.08] bg-[#0B0D14] p-5 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-white">
              Every memory has a story. Let&apos;s find yours.
            </h1>
            <span className="text-xs text-zinc-500">
              LifeLens AI · Your memories, just one question away.
            </span>
          </div>

          <form onSubmit={handleFormSubmit}>
            <div className="optical-border rounded-xl bg-[#050508] p-1.5 flex flex-col sm:flex-row sm:items-center gap-2">
              <div className="flex flex-1 items-center gap-3 px-3 min-w-0">
                <Search
                  className="h-4 w-4 shrink-0 text-violet-300"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => onQueryChange(e.target.value)}
                  placeholder="Ask anything about your memories..."
                  aria-label="Ask anything about your memories"
                  className="w-full bg-transparent py-2.5 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => onQueryChange('')}
                    aria-label="Clear search query"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:from-violet-500 hover:to-blue-500 transition-all duration-150 whitespace-nowrap shrink-0"
              >
                <span>Search</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-zinc-500">Suggested questions:</span>
            {prompts.map((prompt) => (
              <button
                key={prompt.id}
                type="button"
                onClick={() => {
                  onQueryChange(prompt.query);
                  onSubmitQuery(prompt.query);
                }}
                className="text-zinc-300 hover:text-violet-300 underline decoration-white/15 underline-offset-4 hover:decoration-violet-400/60 transition-colors whitespace-nowrap shrink-0"
              >
                {prompt.label}
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-white/[0.09] bg-[#090B11] overflow-hidden">
      <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.95fr] items-stretch divide-y xl:divide-y-0 xl:divide-x divide-white/[0.08]">
        {/* Left Stage: Editorial Headline & Optical Command Search */}
        <div className="relative p-6 sm:p-9 lg:p-11 flex flex-col justify-between">
          {/* Subtle restrained optical glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl"
          />

          <div className="relative z-10 space-y-6">
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span className="font-medium text-violet-300">LifeLens AI</span>
              <span aria-hidden="true">·</span>
              <span>Your memories, just one question away.</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal tracking-tight text-white leading-[1.12] [text-wrap:balance] max-w-2xl">
              Every memory has a story.{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-indigo-200 to-blue-300">
                Let&apos;s find yours.
              </span>
            </h1>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-zinc-400">
              Query your personal archive by moment, emotion, place, or the people who were there—rendered as an instant visual dossier.
            </p>
          </div>

          <div className="relative z-10 mt-8 space-y-4">
            {/* Optical Command Search Bar */}
            <form onSubmit={handleFormSubmit}>
              <div className="optical-border rounded-xl bg-[#050508] p-1.5 shadow-2xl shadow-black/60">
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <div className="flex flex-1 items-center gap-3 px-3 min-w-0">
                    <Search
                      className="h-4 w-4 shrink-0 text-violet-400"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => onQueryChange(e.target.value)}
                      placeholder="Ask anything about your memories..."
                      aria-label="Ask anything about your memories"
                      className="w-full bg-transparent py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:outline-none"
                    />
                    {query && (
                      <button
                        type="button"
                        onClick={() => onQueryChange('')}
                        aria-label="Clear search query"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-medium text-white hover:from-violet-500 hover:to-blue-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                  >
                    <span>Recall</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </form>

            {/* Unboxed Question Shortcuts */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs">
              <span className="text-zinc-500">Quick prompts</span>
              {prompts.map((prompt) => (
                <button
                  key={prompt.id}
                  type="button"
                  onClick={() => {
                    onQueryChange(prompt.query);
                    onSubmitQuery(prompt.query);
                  }}
                  className="text-zinc-300 hover:text-white underline decoration-white/15 underline-offset-4 hover:decoration-blue-400 transition-colors whitespace-nowrap shrink-0"
                >
                  {prompt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Stage: Optical Viewfinder Featured Frame */}
        {activeFrame && (
          <div className="relative bg-[#07080D] p-5 sm:p-7 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-3 pb-4">
              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-zinc-400">
                <span className="text-violet-300">
                  FRAME 0{(frameIndex % featuredMemories.length) + 1}
                </span>
                <span aria-hidden="true">/</span>
                <span>0{featuredMemories.length}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => cycleFrame('prev')}
                  aria-label="Previous featured memory"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#0D1018] text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => cycleFrame('next')}
                  aria-label="Next featured memory"
                  className="flex h-8 w-8 items-center justify-center rounded-md border border-white/[0.08] bg-[#0D1018] text-zinc-400 hover:text-white hover:border-white/20 transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Precision Viewfinder Frame */}
            <button
              type="button"
              onClick={() => onSelectMemory?.(activeFrame)}
              className="group relative flex-1 min-h-[240px] w-full overflow-hidden rounded-lg border border-white/[0.1] bg-black text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <img
                src={activeFrame.imageUrl}
                alt={activeFrame.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/20" />

              {/* Viewfinder Corner Reticles */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-white/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 h-3.5 w-3.5 border-t border-r border-white/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l border-white/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r border-white/45"
              />

              {/* Frame Caption Overlay */}
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-300/90 tabular-nums">
                  <span>{activeFrame.displayDate}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-blue-300" aria-hidden="true" />
                    {activeFrame.location}
                  </span>
                </div>
                <p className="mt-1 font-serif text-lg sm:text-xl text-white group-hover:text-violet-200 transition-colors">
                  {activeFrame.title}
                </p>
              </div>
            </button>

            <div className="pt-3 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>{activeFrame.camera}</span>
              <span className="text-zinc-400">{activeFrame.collectionLabel}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
