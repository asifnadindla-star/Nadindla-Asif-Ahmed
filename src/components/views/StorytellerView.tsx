import React, { useMemo, useState } from 'react';
import { BookOpen, Check, Copy } from 'lucide-react';
import type { MemoryItem, StoryChapter } from '../../types/memory';

interface StorytellerViewProps {
  chapters: StoryChapter[];
  memories: MemoryItem[];
  onSelectMemory: (memory: MemoryItem) => void;
}

type StoryStyle = 'editorial' | 'journal' | 'keepsake';

export function StorytellerView({
  chapters,
  memories,
  onSelectMemory,
}: StorytellerViewProps) {
  const [selectedChapterId, setSelectedChapterId] = useState(chapters[0].id);
  const [storyStyle, setStoryStyle] = useState<StoryStyle>('editorial');
  const [copied, setCopied] = useState(false);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId) ?? chapters[0],
    [chapters, selectedChapterId]
  );

  const linkedMemories = useMemo(
    () =>
      activeChapter.memoryIds
        .map((id) => memories.find((m) => m.id === id))
        .filter((m): m is MemoryItem => Boolean(m)),
    [activeChapter, memories]
  );

  const styleLead: Record<StoryStyle, string> = {
    editorial: 'Narrative Essay',
    journal: 'First-Person Reflection',
    keepsake: 'Anniversary Keepsake',
  };

  const handleCopyStory = async () => {
    const text = [
      activeChapter.title,
      activeChapter.subtitle,
      '',
      ...activeChapter.paragraphs,
      '',
      `"${activeChapter.highlightQuote}"`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
        <div>
          <p className="font-mono text-xs text-violet-300">
            05 · Monograph Press
          </p>
          <h1 className="mt-1.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white">
            AI Storyteller
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400 max-w-2xl">
            Synthesize photographic plates, places, and dates into cohesive written chapters.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#0B0D14] border border-white/[0.08] p-1 self-start lg:self-auto">
          {(
            [
              { id: 'editorial', label: 'Editorial Essay' },
              { id: 'journal', label: 'Reflective Journal' },
              { id: 'keepsake', label: 'Keepsake Tribute' },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setStoryStyle(mode.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                storyStyle === mode.id
                  ? 'bg-gradient-to-r from-violet-600/85 to-blue-600/85 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] gap-6 items-start">
        {/* Chapter Folio Selector */}
        <div className="space-y-2.5">
          <p className="text-xs font-medium text-zinc-500 px-1">
            Chapters
          </p>
          {chapters.map((chapter, index) => {
            const isSelected = chapter.id === activeChapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedChapterId(chapter.id)}
                className={`w-full rounded-xl border p-4 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isSelected
                    ? 'bg-gradient-to-br from-violet-600/15 to-blue-600/10 border-violet-400/45 text-white'
                    : 'bg-[#0B0D14] border-white/[0.08] text-zinc-300 hover:border-white/20'
                }`}
              >
                <p className="font-mono text-[11px] tabular-nums text-zinc-400">
                  0{index + 1} · {chapter.timeframe}
                </p>
                <h2 className="mt-1.5 font-serif text-lg text-white">
                  {chapter.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400 line-clamp-2">
                  {chapter.subtitle}
                </p>
              </button>
            );
          })}
        </div>

        {/* Broadsheet Monograph Canvas */}
        <article className="rounded-xl border border-white/[0.08] bg-[#0B0D14] p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.07] pb-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-blue-300 font-medium">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{styleLead[storyStyle]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-zinc-400">
                  {activeChapter.timeframe}
                </span>
              </div>
              <h2 className="mt-2.5 font-serif text-3xl sm:text-4xl font-normal tracking-tight text-white [text-wrap:balance]">
                {activeChapter.title}
              </h2>
              <p className="mt-2 text-sm sm:text-base text-zinc-400 max-w-2xl">
                {activeChapter.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyStory}
              className="inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy prose</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-5 max-w-3xl">
            {activeChapter.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-base leading-[1.8] text-zinc-200/95"
              >
                {p}
              </p>
            ))}
          </div>

          <blockquote className="rounded-xl border border-violet-400/25 bg-gradient-to-r from-violet-500/[0.08] to-blue-500/[0.05] p-6">
            <p className="font-serif italic text-lg sm:text-xl leading-relaxed text-zinc-100">
              &ldquo;{activeChapter.highlightQuote}&rdquo;
            </p>
          </blockquote>

          {/* Photographic Plates */}
          <div className="pt-2 space-y-4">
            <h3 className="font-mono text-xs text-zinc-400">
              Photographic Plates ({linkedMemories.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {linkedMemories.map((mem, idx) => (
                <button
                  key={mem.id}
                  type="button"
                  onClick={() => onSelectMemory(mem)}
                  className="group flex items-center gap-4 rounded-xl border border-white/[0.08] bg-[#07080D] p-3 text-left hover:border-blue-400/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <img
                    src={mem.imageUrl}
                    alt={mem.title}
                    referrerPolicy="no-referrer"
                    className="h-20 w-24 shrink-0 rounded-lg object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] tabular-nums text-zinc-500">
                      Plate 0{idx + 1} · {mem.displayDate}
                    </p>
                    <p className="mt-0.5 font-serif text-base text-white group-hover:text-blue-200 transition-colors truncate">
                      {mem.title}
                    </p>
                    <p className="mt-0.5 text-xs text-zinc-400 truncate">
                      {mem.location}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
