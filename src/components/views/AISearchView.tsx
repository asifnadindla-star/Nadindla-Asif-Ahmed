import React, { useMemo } from 'react';
import { Calendar, MapPin, Users } from 'lucide-react';
import type { MemoryItem, QuickPrompt } from '../../types/memory';
import { searchMemoriesSemantically } from '../../data/memories';
import { SearchHero } from '../SearchHero';
import { MemoryCard } from '../MemoryCard';

interface AISearchViewProps {
  memories: MemoryItem[];
  prompts: QuickPrompt[];
  query: string;
  submittedQuery: string;
  onQueryChange: (q: string) => void;
  onSubmitQuery: (q: string) => void;
  onSelectMemory: (memory: MemoryItem) => void;
  onToggleFavorite: (id: string) => void;
}

export function AISearchView({
  memories,
  prompts,
  query,
  submittedQuery,
  onQueryChange,
  onSubmitQuery,
  onSelectMemory,
  onToggleFavorite,
}: AISearchViewProps) {
  const activeQuery = submittedQuery || prompts[0]?.query || '';

  const recall = useMemo(
    () => searchMemoriesSemantically(activeQuery, memories),
    [activeQuery, memories]
  );

  return (
    <div className="space-y-8">
      <SearchHero
        query={query}
        onQueryChange={onQueryChange}
        onSubmitQuery={onSubmitQuery}
        prompts={prompts}
        compact
      />

      {/* Split Forensic Recall Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-6 items-start">
        {/* Left Pane: Structured Semantic Recall Dossier */}
        <aside
          aria-label="Memory Recall Brief"
          className="lg:sticky lg:top-24 rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6 space-y-6"
        >
          <div className="border-b border-white/[0.07] pb-4">
            <p className="font-mono text-[11px] text-violet-300">
              Recall Dossier
            </p>
            <h2 className="mt-1 font-serif text-xl text-white">
              Synthesized Answer
            </h2>
            <p className="mt-1 text-xs text-zinc-400 leading-relaxed">
              &ldquo;{activeQuery}&rdquo;
            </p>
          </div>

          <p className="text-sm leading-relaxed text-zinc-200">
            {recall.summary}
          </p>

          {recall.results.length > 0 && (
            <dl className="space-y-4 pt-4 border-t border-white/[0.07]">
              <div>
                <dt className="flex items-center gap-2 text-xs text-zinc-500">
                  <Users className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                  <span>People Recognized</span>
                </dt>
                <dd className="mt-1 text-sm text-zinc-200">
                  {recall.people.length > 0
                    ? recall.people.join(' · ')
                    : 'Unspecified'}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs text-zinc-500">
                  <MapPin className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  <span>Locations</span>
                </dt>
                <dd className="mt-1 text-sm text-zinc-200">
                  {recall.locations.join(' · ')}
                </dd>
              </div>

              <div>
                <dt className="flex items-center gap-2 text-xs text-zinc-500">
                  <Calendar className="h-3.5 w-3.5 text-indigo-300" aria-hidden="true" />
                  <span>Timeframe</span>
                </dt>
                <dd className="mt-1 font-mono text-sm tabular-nums text-zinc-200">
                  {recall.timeframe}
                </dd>
              </div>
            </dl>
          )}
        </aside>

        {/* Right Pane: Matched Memory Evidence Frames */}
        <section aria-labelledby="matched-frames-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3
              id="matched-frames-heading"
              className="font-serif text-xl text-white"
            >
              Matched Frames
            </h3>
            <span className="font-mono text-xs tabular-nums text-blue-300">
              {recall.results.length}{' '}
              {recall.results.length === 1 ? 'match' : 'matches'}
            </span>
          </div>

          {recall.results.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {recall.results.map((memory) => (
                <MemoryCard
                  key={memory.id}
                  memory={memory}
                  onSelect={onSelectMemory}
                  onToggleFavorite={onToggleFavorite}
                  showMatchReason
                />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-white/[0.08] bg-[#0B0D14] p-10 text-center">
              <p className="text-sm text-zinc-300">
                Try asking about Kyoto lanterns, Maya&apos;s birthday, Big Sur, or college library nights.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
