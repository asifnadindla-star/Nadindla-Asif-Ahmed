import React, { useState } from 'react';
import { Heart, MapPin, ImageOff } from 'lucide-react';
import type { MemoryItem } from '../types/memory';

interface MemoryCardProps {
  memory: MemoryItem;
  onSelect: (memory: MemoryItem) => void;
  onToggleFavorite: (id: string) => void;
  showMatchReason?: boolean;
  featured?: boolean;
}

export function MemoryCard({
  memory,
  onSelect,
  onToggleFavorite,
  showMatchReason = false,
  featured = false,
}: MemoryCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl bg-[#0B0D14] border border-white/[0.08] hover:border-blue-400/45 transition-all duration-200 ${
        featured ? 'md:col-span-2' : ''
      }`}
    >
      {/* Photograph Frame */}
      <div
        className={`relative w-full overflow-hidden bg-[#121520] ${
          featured ? 'aspect-[16/9]' : 'aspect-[4/3]'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(memory)}
          className="block h-full w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-violet-400"
          aria-label={`Open memory: ${memory.title}`}
        >
          {!imageError ? (
            <img
              src={memory.imageUrl}
              alt={`${memory.title} — ${memory.location}`}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.035]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-violet-950/50 via-[#0E111B] to-blue-950/50 p-6 text-center">
              <ImageOff className="h-6 w-6 text-zinc-400 mb-2" aria-hidden="true" />
              <span className="text-sm font-medium text-zinc-200">
                {memory.title}
              </span>
              <span className="mt-1 text-xs text-zinc-400">
                {memory.location}
              </span>
            </div>
          )}

          {/* Measured Dark Scrim */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-85" />

          {/* Precision Corner Ticks on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-white/0 group-hover:border-white/55 transition-colors duration-200"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-white/0 group-hover:border-white/55 transition-colors duration-200"
          />

          {/* Bottom Location Stamp */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-200">
              <MapPin className="h-3.5 w-3.5 text-blue-300 shrink-0" aria-hidden="true" />
              <span className="truncate">{memory.location}</span>
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-zinc-300/80">
              {memory.camera}
            </span>
          </div>
        </button>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(memory.id);
          }}
          aria-label={
            memory.favorite
              ? `Remove ${memory.title} from favorites`
              : `Mark ${memory.title} as favorite`
          }
          aria-pressed={memory.favorite}
          className={`absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-lg backdrop-blur-md border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
            memory.favorite
              ? 'bg-violet-600/85 border-violet-300/40 text-white'
              : 'bg-black/50 border-white/15 text-zinc-200 hover:bg-black/75 hover:text-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${memory.favorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Archival Metadata Footer */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-mono tabular-nums text-zinc-300">
            {memory.displayDate}
          </span>
          <span aria-hidden="true">·</span>
          <span className="text-violet-300 font-medium truncate">
            {memory.collectionLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(memory)}
          className="mt-2 text-left focus-visible:outline-none focus-visible:underline"
        >
          <h3
            className={`font-serif font-medium text-white group-hover:text-violet-200 transition-colors line-clamp-1 ${
              featured ? 'text-xl sm:text-2xl' : 'text-lg'
            }`}
          >
            {memory.title}
          </h3>
        </button>

        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400 line-clamp-2">
          {memory.story}
        </p>

        {showMatchReason && memory.matchReason ? (
          <p className="mt-3 pt-3 border-t border-white/[0.06] font-mono text-[11px] text-blue-300 truncate">
            {memory.matchReason}
          </p>
        ) : (
          memory.people.length > 0 && (
            <p className="mt-auto pt-3 text-xs text-zinc-500 truncate">
              {memory.people.join(' · ')}
            </p>
          )
        )}
      </div>
    </article>
  );
}
