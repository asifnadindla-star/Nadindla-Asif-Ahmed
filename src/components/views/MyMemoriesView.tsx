import React, { useMemo, useState } from 'react';
import { Heart, Search, SlidersHorizontal, Upload } from 'lucide-react';
import type {
  CollectionId,
  MemoryCollection,
  MemoryItem,
} from '../../types/memory';
import { MemoryCard } from '../MemoryCard';

interface MyMemoriesViewProps {
  memories: MemoryItem[];
  collections: MemoryCollection[];
  activeCollection: CollectionId | 'all';
  onChangeCollection: (col: CollectionId | 'all') => void;
  onSelectMemory: (memory: MemoryItem) => void;
  onToggleFavorite: (id: string) => void;
  onOpenUploadModal: () => void;
}

export function MyMemoriesView({
  memories,
  collections,
  activeCollection,
  onChangeCollection,
  onSelectMemory,
  onToggleFavorite,
  onOpenUploadModal,
}: MyMemoriesViewProps) {
  const [localFilter, setLocalFilter] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const visibleMemories = useMemo(() => {
    const q = localFilter.trim().toLowerCase();
    return memories
      .filter((m) =>
        activeCollection === 'all' ? true : m.collection === activeCollection
      )
      .filter((m) => (favoritesOnly ? m.favorite : true))
      .filter((m) => {
        if (!q) return true;
        return (
          m.title.toLowerCase().includes(q) ||
          m.location.toLowerCase().includes(q) ||
          m.story.toLowerCase().includes(q) ||
          m.people.some((p) => p.toLowerCase().includes(q))
        );
      })
      .sort((a, b) =>
        sortOrder === 'newest'
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date)
      );
  }, [memories, activeCollection, favoritesOnly, localFilter, sortOrder]);

  const activeCollectionObj = collections.find(
    (c) => c.id === activeCollection
  );

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <p className="font-mono text-xs text-violet-300">
            02 · Personal Archive
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white">
            {activeCollectionObj ? activeCollectionObj.name : 'My Memories'}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400 max-w-2xl">
            {activeCollectionObj
              ? activeCollectionObj.description
              : 'Every frame, note, and milestone indexed in your private LifeLens AI vault.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono text-xs tabular-nums text-zinc-400">
            {visibleMemories.length}{' '}
            {visibleMemories.length === 1 ? 'frame' : 'frames'}
          </span>
          <button
            type="button"
            onClick={onOpenUploadModal}
            className="inline-flex items-center gap-2 rounded-lg border border-violet-400/40 bg-violet-500/10 px-4 py-2 text-xs font-medium text-violet-200 hover:bg-violet-500/20 transition-colors whitespace-nowrap shrink-0"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Memory</span>
          </button>
        </div>
      </div>

      {/* Controls Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-[#0B0D14] border border-white/[0.08] p-1">
          <button
            type="button"
            onClick={() => onChangeCollection('all')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeCollection === 'all'
                ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            All Collections
          </button>
          {collections.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => onChangeCollection(col.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeCollection === col.id
                  ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {col.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-initial sm:w-64">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-zinc-500"
              aria-hidden="true"
            />
            <input
              type="text"
              value={localFilter}
              onChange={(e) => setLocalFilter(e.target.value)}
              placeholder="Filter by person, place..."
              aria-label="Filter memories by keyword"
              className="w-full rounded-lg bg-[#0B0D14] border border-white/[0.08] pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-violet-400/50 focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setFavoritesOnly((prev) => !prev)}
            aria-pressed={favoritesOnly}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              favoritesOnly
                ? 'border-violet-400/50 bg-violet-500/15 text-violet-200'
                : 'border-white/[0.08] bg-[#0B0D14] text-zinc-300 hover:text-white'
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${favoritesOnly ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>Favorites</span>
          </button>

          <button
            type="button"
            onClick={() =>
              setSortOrder((prev) => (prev === 'newest' ? 'oldest' : 'newest'))
            }
            className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B0D14] px-3.5 py-2 text-xs font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{sortOrder === 'newest' ? 'Newest first' : 'Oldest first'}</span>
          </button>
        </div>
      </div>

      {/* Contact Grid */}
      {visibleMemories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visibleMemories.map((memory) => (
            <MemoryCard
              key={memory.id}
              memory={memory}
              onSelect={onSelectMemory}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-white/[0.08] bg-[#0B0D14] p-12 text-center">
          <p className="font-serif text-xl text-white">
            No matching frames found
          </p>
          <p className="mt-1.5 text-sm text-zinc-400">
            Reset your filters or upload a new photograph to this folio.
          </p>
          <button
            type="button"
            onClick={() => {
              onChangeCollection('all');
              setFavoritesOnly(false);
              setLocalFilter('');
            }}
            className="mt-5 rounded-lg bg-white/[0.07] px-4 py-2 text-xs font-medium text-white hover:bg-white/[0.12] transition-colors"
          >
            Reset all filters
          </button>
        </div>
      )}
    </div>
  );
}
