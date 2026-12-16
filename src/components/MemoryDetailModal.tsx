import React, { useEffect } from 'react';
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Users,
  X,
} from 'lucide-react';
import type { MemoryItem } from '../types/memory';

interface MemoryDetailModalProps {
  memory: MemoryItem | null;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function MemoryDetailModal({
  memory,
  onClose,
  onToggleFavorite,
  onNavigate,
}: MemoryDetailModalProps) {
  useEffect(() => {
    if (!memory) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onNavigate('prev');
      if (e.key === 'ArrowRight') onNavigate('next');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [memory, onClose, onNavigate]);

  if (!memory) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="memory-detail-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl overflow-hidden rounded-xl border border-white/[0.12] bg-[#0B0D14] shadow-2xl grid grid-cols-1 lg:grid-cols-[1.4fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Photograph Stage */}
        <div className="relative bg-black flex items-center justify-center min-h-[260px] sm:min-h-[440px]">
          <img
            src={memory.imageUrl}
            alt={memory.title}
            referrerPolicy="no-referrer"
            className="h-full w-full max-h-[78vh] object-cover"
          />

          <button
            type="button"
            onClick={() => onNavigate('prev')}
            aria-label="Previous memory"
            className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 border border-white/15 text-white hover:bg-black/85 transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('next')}
            aria-label="Next memory"
            className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-lg bg-black/60 border border-white/15 text-white hover:bg-black/85 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Archival Inspection Panel */}
        <div className="flex flex-col justify-between p-6 sm:p-8 border-t lg:border-t-0 lg:border-l border-white/[0.08]">
          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] text-violet-300">
                  {memory.collectionLabel}
                </p>
                <h2
                  id="memory-detail-title"
                  className="mt-1.5 font-serif text-2xl sm:text-3xl font-normal text-white leading-snug"
                >
                  {memory.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close memory detail"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-zinc-300">
              {memory.story}
            </p>

            <dl className="space-y-3 pt-4 border-t border-white/[0.08] text-sm">
              <div className="flex items-center gap-3 text-zinc-300">
                <Calendar className="h-4 w-4 text-violet-300 shrink-0" aria-hidden="true" />
                <dt className="sr-only">Date</dt>
                <dd className="font-mono text-xs tabular-nums">
                  {memory.displayDate}
                </dd>
              </div>

              <div className="flex items-center gap-3 text-zinc-300">
                <MapPin className="h-4 w-4 text-blue-300 shrink-0" aria-hidden="true" />
                <dt className="sr-only">Location</dt>
                <dd className="text-sm">{memory.location}</dd>
              </div>

              {memory.people.length > 0 && (
                <div className="flex items-center gap-3 text-zinc-300">
                  <Users className="h-4 w-4 text-indigo-300 shrink-0" aria-hidden="true" />
                  <dt className="sr-only">People</dt>
                  <dd className="text-sm">{memory.people.join(' · ')}</dd>
                </div>
              )}

              <div className="flex items-center gap-3 text-zinc-400">
                <Camera className="h-4 w-4 text-zinc-400 shrink-0" aria-hidden="true" />
                <dt className="sr-only">Camera</dt>
                <dd className="font-mono text-xs">{memory.camera}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 pt-5 border-t border-white/[0.08] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onToggleFavorite(memory.id)}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                memory.favorite
                  ? 'border-violet-400/50 bg-violet-500/15 text-violet-200'
                  : 'border-white/[0.1] bg-white/[0.03] text-zinc-200 hover:bg-white/[0.07]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${memory.favorite ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
              <span>{memory.favorite ? 'Favorited' : 'Add to Favorites'}</span>
            </button>

            <span className="font-mono text-[11px] text-zinc-500 hidden sm:inline">
              ← → navigate · ESC close
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
