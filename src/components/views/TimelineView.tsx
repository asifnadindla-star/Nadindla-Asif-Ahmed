import React, { useMemo, useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import type { MemoryItem } from '../../types/memory';

interface TimelineViewProps {
  memories: MemoryItem[];
  onSelectMemory: (memory: MemoryItem) => void;
}

export function TimelineView({ memories, onSelectMemory }: TimelineViewProps) {
  const years = useMemo(() => {
    const set = new Set(memories.map((m) => m.date.slice(0, 4)));
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [memories]);

  const [selectedYear, setSelectedYear] = useState<string>('all');

  const groupedByYear = useMemo(() => {
    const sorted = [...memories].sort((a, b) => b.date.localeCompare(a.date));
    const filtered =
      selectedYear === 'all'
        ? sorted
        : sorted.filter((m) => m.date.startsWith(selectedYear));

    const map = new Map<string, MemoryItem[]>();
    for (const item of filtered) {
      const year = item.date.slice(0, 4);
      const list = map.get(year) ?? [];
      list.push(item);
      map.set(year, list);
    }
    return Array.from(map.entries());
  }, [memories, selectedYear]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <p className="font-mono text-xs text-violet-300">
            04 · Chronological Reel
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white">
            Memory Timeline
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Trace every photograph and milestone across years and seasons.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0B0D14] border border-white/[0.08] p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSelectedYear('all')}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedYear === 'all'
                ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Years
          </button>
          {years.map((year) => (
            <button
              key={year}
              type="button"
              onClick={() => setSelectedYear(year)}
              className={`rounded-md px-3 py-1.5 font-mono text-xs tabular-nums font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedYear === year
                  ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-12">
        {groupedByYear.map(([year, items]) => (
          <section key={year} aria-label={`Year ${year}`} className="space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="font-serif text-3xl font-normal font-mono tabular-nums text-white">
                {year}
              </h2>
              <div className="h-px flex-1 bg-white/[0.08]" />
              <span className="font-mono text-xs tabular-nums text-zinc-500">
                {items.length} {items.length === 1 ? 'frame' : 'frames'}
              </span>
            </div>

            <div className="relative pl-6 sm:pl-8 space-y-5 before:content-[''] before:absolute before:left-[6px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-transparent">
              {items.map((memory) => (
                <article
                  key={memory.id}
                  className="relative group rounded-xl border border-white/[0.08] bg-[#0B0D14] hover:border-violet-400/45 transition-all duration-200 overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[24px] sm:-left-[32px] top-7 h-3 w-3 rounded-full border-2 border-[#050508] bg-gradient-to-r from-violet-400 to-blue-400"
                  />

                  <button
                    type="button"
                    onClick={() => onSelectMemory(memory)}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-[260px_1fr] items-stretch focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400"
                  >
                    <div className="aspect-[4/3] md:aspect-auto md:h-full overflow-hidden bg-[#121520]">
                      <img
                        src={memory.imageUrl}
                        alt={memory.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5 sm:p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                          <span className="font-mono tabular-nums text-zinc-200">
                            {memory.displayDate}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="text-violet-300 font-medium">
                            {memory.collectionLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 text-zinc-400">
                            <MapPin className="h-3 w-3 text-blue-300" aria-hidden="true" />
                            {memory.location}
                          </span>
                        </div>

                        <h3 className="mt-2 font-serif text-xl text-white group-hover:text-violet-200 transition-colors">
                          {memory.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-zinc-400 max-w-2xl">
                          {memory.story}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-4 text-xs text-zinc-500">
                        <span className="font-mono truncate">
                          {memory.people.length > 0
                            ? `${memory.people.join(' · ')}`
                            : memory.camera}
                        </span>
                        <span className="inline-flex items-center gap-1 text-blue-300 font-medium shrink-0">
                          <span>Inspect frame</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
