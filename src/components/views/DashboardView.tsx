import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Heart,
  LayoutGrid,
  List,
  Upload,
} from 'lucide-react';
import type {
  CollectionId,
  MemoryCollection,
  MemoryItem,
  QuickPrompt,
} from '../../types/memory';
import { SearchHero } from '../SearchHero';
import { CollectionCard } from '../CollectionCard';
import { MemoryCard } from '../MemoryCard';

interface DashboardViewProps {
  memories: MemoryItem[];
  collections: MemoryCollection[];
  collectionCounts: Record<CollectionId, number>;
  prompts: QuickPrompt[];
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  onExecuteSearch: (q: string) => void;
  onSelectCollection: (id: CollectionId) => void;
  onViewAllMemories: () => void;
  onSelectMemory: (memory: MemoryItem) => void;
  onToggleFavorite: (id: string) => void;
  onOpenUploadModal: () => void;
}

type DashboardFilter = 'all' | 'favorites' | CollectionId;

export function DashboardView({
  memories,
  collections,
  collectionCounts,
  prompts,
  searchQuery,
  onSearchQueryChange,
  onExecuteSearch,
  onSelectCollection,
  onViewAllMemories,
  onSelectMemory,
  onToggleFavorite,
  onOpenUploadModal,
}: DashboardViewProps) {
  const [recentFilter, setRecentFilter] = useState<DashboardFilter>('all');
  const [viewMode, setViewMode] = useState<'sheet' | 'index'>('sheet');

  const sortedMemories = useMemo(
    () => [...memories].sort((a, b) => b.date.localeCompare(a.date)),
    [memories]
  );

  const filteredRecent = useMemo(() => {
    if (recentFilter === 'all') return sortedMemories;
    if (recentFilter === 'favorites')
      return sortedMemories.filter((m) => m.favorite);
    return sortedMemories.filter((m) => m.collection === recentFilter);
  }, [sortedMemories, recentFilter]);

  return (
    <div className="space-y-12">
      {/* Split-Stage Search & Optical Viewfinder Hero */}
      <SearchHero
        query={searchQuery}
        onQueryChange={onSearchQueryChange}
        onSubmitQuery={onExecuteSearch}
        prompts={prompts}
        featuredMemories={sortedMemories}
        onSelectMemory={onSelectMemory}
      />

      {/* Memory Collections Folio */}
      <section aria-labelledby="collections-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <h2
              id="collections-heading"
              className="font-serif text-2xl font-normal tracking-tight text-white"
            >
              Memory Collections
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Curated folios organized by life chapter and setting.
            </p>
          </div>
          <button
            type="button"
            onClick={onViewAllMemories}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-300 hover:text-blue-200 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open full archive</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
              count={collectionCounts[collection.id] ?? 0}
              onSelect={onSelectCollection}
            />
          ))}
        </div>
      </section>

      {/* Recent Memories Contact Sheet / Archival Index */}
      <section aria-labelledby="recent-memories-heading" className="space-y-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <h2
              id="recent-memories-heading"
              className="font-serif text-2xl font-normal tracking-tight text-white"
            >
              Recent Memories
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Inspect frames on the light table or scan the chronological archive index.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter recent memories"
              className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#0B0D14] border border-white/[0.08] p-1"
            >
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'favorites', label: 'Favorites' },
                  { id: 'college-days', label: 'College Days' },
                  { id: 'travel', label: 'Travel' },
                  { id: 'birthdays', label: 'Birthdays' },
                  { id: 'friends', label: 'Friends' },
                ] as const
              ).map((tab) => {
                const active = recentFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setRecentFilter(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      active
                        ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                        : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Contact Sheet vs Index Table Switcher */}
            <div className="flex items-center gap-1 rounded-lg bg-[#0B0D14] border border-white/[0.08] p-1">
              <button
                type="button"
                onClick={() => setViewMode('sheet')}
                aria-label="Contact sheet view"
                aria-pressed={viewMode === 'sheet'}
                className={`flex h-7 w-8 items-center justify-center rounded-md transition-colors ${
                  viewMode === 'sheet'
                    ? 'bg-white/[0.1] text-white'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                aria-label="Archival index table view"
                aria-pressed={viewMode === 'index'}
                className={`flex h-7 w-8 items-center justify-center rounded-md transition-colors ${
                  viewMode === 'index'
                    ? 'bg-white/[0.1] text-white'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {filteredRecent.length === 0 ? (
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0D14] p-10 text-center">
            <p className="font-serif text-lg text-white">
              No memories match this filter yet
            </p>
            <p className="mt-1.5 text-sm text-zinc-400">
              Switch back to All or upload a new photograph to populate this folio.
            </p>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRecentFilter('all')}
                className="rounded-lg border border-white/10 px-4 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.06] transition-colors"
              >
                Show all
              </button>
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-medium text-white hover:from-violet-500 hover:to-blue-500 transition-colors"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Upload Memories</span>
              </button>
            </div>
          </div>
        ) : viewMode === 'sheet' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {filteredRecent.map((memory, idx) => (
              <MemoryCard
                key={memory.id}
                memory={memory}
                onSelect={onSelectMemory}
                onToggleFavorite={onToggleFavorite}
                featured={idx === 0 && filteredRecent.length >= 4}
              />
            ))}
          </div>
        ) : (
          /* High-Density Studio Archival Index Table */
          <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-[#0B0D14]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#08090E] text-[11px] font-medium text-zinc-400">
                  <th className="py-3 px-4">Frame</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Location</th>
                  <th className="py-3 px-4">Collection</th>
                  <th className="py-3 px-4 hidden md:table-cell">People</th>
                  <th className="py-3 px-4 hidden lg:table-cell">Optics</th>
                  <th className="py-3 px-4 text-right">Save</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {filteredRecent.map((memory) => (
                  <tr
                    key={memory.id}
                    onClick={() => onSelectMemory(memory)}
                    className="cursor-pointer hover:bg-white/[0.03] transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={memory.imageUrl}
                          alt={memory.title}
                          referrerPolicy="no-referrer"
                          className="h-10 w-14 shrink-0 rounded-md object-cover border border-white/10"
                        />
                        <span className="font-medium text-white truncate max-w-[220px]">
                          {memory.title}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-xs tabular-nums text-zinc-300 whitespace-nowrap">
                      {memory.displayDate}
                    </td>
                    <td className="py-3 px-4 text-xs text-zinc-400 whitespace-nowrap">
                      {memory.location}
                    </td>
                    <td className="py-3 px-4 text-xs text-violet-300 whitespace-nowrap">
                      {memory.collectionLabel}
                    </td>
                    <td className="py-3 px-4 text-xs text-zinc-400 hidden md:table-cell truncate max-w-[200px]">
                      {memory.people.join(' · ') || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-[11px] text-zinc-500 hidden lg:table-cell whitespace-nowrap">
                      {memory.camera}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(memory.id);
                        }}
                        aria-label={`Toggle favorite for ${memory.title}`}
                        className={`inline-flex h-8 w-8 items-center justify-center rounded-md transition-colors ${
                          memory.favorite
                            ? 'text-violet-400'
                            : 'text-zinc-500 hover:text-white'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            memory.favorite ? 'fill-current' : ''
                          }`}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
