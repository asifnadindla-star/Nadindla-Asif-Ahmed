import React from 'react';
import { Menu, Search, Upload } from 'lucide-react';
import type { NavSection } from '../types/memory';

interface TopBarProps {
  activeSection: NavSection;
  onOpenMobileMenu: () => void;
  onOpenUploadModal: () => void;
  onJumpToSearch: () => void;
}

const SECTION_LABELS: Record<NavSection, string> = {
  dashboard: 'Dashboard',
  memories: 'My Memories',
  search: 'AI Search',
  timeline: 'Timeline',
  storyteller: 'AI Storyteller',
};

export function TopBar({
  activeSection,
  onOpenMobileMenu,
  onOpenUploadModal,
  onJumpToSearch,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-6 border-b border-white/[0.08] bg-[#050508]/90 backdrop-blur-md px-4 sm:px-8 h-16">
      {/* Zone 1: Mobile Trigger + Brand & Section Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#0B0D14] text-zinc-300 hover:text-white transition-colors"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2.5 text-sm min-w-0">
          <span className="font-display font-semibold text-white whitespace-nowrap shrink-0">
            LifeLens AI
          </span>
          <span className="text-zinc-700" aria-hidden="true">
            /
          </span>
          <span className="text-zinc-400 truncate">
            {SECTION_LABELS[activeSection]}
          </span>
        </div>
      </div>

      {/* Zone 2: Quick Search Shortcut */}
      <button
        type="button"
        onClick={onJumpToSearch}
        className="hidden md:flex items-center justify-between gap-6 w-72 rounded-lg border border-white/[0.08] bg-[#0B0D14] px-3.5 py-2 text-xs text-zinc-400 hover:border-violet-400/40 hover:text-zinc-200 transition-colors whitespace-nowrap shrink-0"
      >
        <span className="flex items-center gap-2">
          <Search className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
          <span>Jump to AI Search...</span>
        </span>
        <kbd className="font-mono text-[10px] text-zinc-500">⌘K</kbd>
      </button>

      {/* Zone 3: Primary CTA */}
      <div className="flex items-center shrink-0">
        <button
          type="button"
          onClick={onOpenUploadModal}
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs sm:text-sm font-medium text-white shadow-sm hover:from-violet-500 hover:to-blue-500 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
        >
          <Upload className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Upload Memories</span>
        </button>
      </div>
    </header>
  );
}
