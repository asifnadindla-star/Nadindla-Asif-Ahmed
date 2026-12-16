import React, { useState } from 'react';
import { ArrowUpRight, ImageOff } from 'lucide-react';
import type { MemoryCollection } from '../types/memory';

interface CollectionCardProps {
  collection: MemoryCollection;
  index: number;
  count: number;
  onSelect: (id: MemoryCollection['id']) => void;
}

export function CollectionCard({
  collection,
  index,
  count,
  onSelect,
}: CollectionCardProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(collection.id)}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0D14] text-left hover:border-violet-400/45 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
    >
      {/* Top Optical Index Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-[#08090E]">
        <span className="font-mono text-[11px] tabular-nums text-zinc-500 group-hover:text-violet-300 transition-colors">
          0{index + 1} · {collection.dateSpan}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-zinc-400">
          {count} {count === 1 ? 'frame' : 'frames'}
        </span>
      </div>

      {/* Wide Archival Preview */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121520]">
        {!imgFailed ? (
          <img
            src={collection.coverImage}
            alt={`${collection.name} memory collection`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-violet-950/60 to-blue-950/60">
            <ImageOff className="h-5 w-5 text-zinc-400" aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D14] via-black/25 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2">
          <h3 className="font-serif text-xl font-medium text-white group-hover:text-blue-200 transition-colors">
            {collection.name}
          </h3>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-zinc-200 group-hover:border-violet-400/60 group-hover:bg-gradient-to-r group-hover:from-violet-600 group-hover:to-blue-600 group-hover:text-white transition-all duration-200">
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>

      <div className="px-4 py-3.5">
        <p className="text-xs leading-relaxed text-zinc-400 line-clamp-2">
          {collection.description}
        </p>
      </div>
    </button>
  );
}
