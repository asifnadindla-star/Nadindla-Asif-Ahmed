import React from 'react';
import {
  LayoutDashboard,
  Images,
  Search,
  Clock,
  BookOpen,
  X,
} from 'lucide-react';
import type {
  CollectionId,
  MemoryCollection,
  NavSection,
} from '../types/memory';

interface SidebarProps {
  activeSection: NavSection;
  activeCollection: CollectionId | 'all';
  onSelectSection: (section: NavSection) => void;
  onSelectCollection: (collectionId: CollectionId) => void;
  collections: MemoryCollection[];
  collectionCounts: Record<CollectionId, number>;
  totalMemories: number;
  favoriteCount: number;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{
  id: NavSection;
  index: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', index: '01', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'memories', index: '02', label: 'My Memories', icon: Images },
  { id: 'search', index: '03', label: 'AI Search', icon: Search },
  { id: 'timeline', index: '04', label: 'Timeline', icon: Clock },
  { id: 'storyteller', index: '05', label: 'AI Storyteller', icon: BookOpen },
];

export function Sidebar({
  activeSection,
  activeCollection,
  onSelectSection,
  onSelectCollection,
  collections,
  collectionCounts,
  totalMemories,
  favoriteCount,
  isMobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const sidebarBody = (
    <div className="flex h-full flex-col bg-[#07080D] border-r border-white/[0.08]">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-5 h-16 border-b border-white/[0.08]">
        <button
          type="button"
          onClick={() => {
            onSelectSection('dashboard');
            onCloseMobile();
          }}
          className="flex items-center gap-3 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded-md"
        >
          <div className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-white shadow-md shadow-violet-950/50 transition-transform duration-200 group-hover:scale-105">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <rect
                x="3.5"
                y="3.5"
                width="17"
                height="17"
                rx="4"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <circle
                cx="12"
                cy="12"
                r="4"
                stroke="currentColor"
                strokeWidth="1.75"
              />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </div>
          <div className="min-w-0">
            <span className="block font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap">
              LifeLens AI
            </span>
            <span className="block text-[11px] text-zinc-500 truncate">
              Personal Memory Vault
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation menu"
          className="lg:hidden flex h-9 w-9 items-center justify-center rounded-md text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Primary Studio Navigation */}
      <nav
        aria-label="Main navigation"
        className="flex-1 overflow-y-auto px-3 py-6 space-y-8"
      >
        <div className="space-y-1">
          <p className="px-3 pb-2 text-[11px] font-medium tracking-wide text-zinc-500">
            Studio Index
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectSection(item.id);
                  onCloseMobile();
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isActive
                    ? 'bg-white/[0.07] text-white font-medium'
                    : 'text-zinc-400 hover:bg-white/[0.035] hover:text-zinc-100'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 transition-colors ${
                      isActive
                        ? 'text-violet-300'
                        : 'text-zinc-500 group-hover:text-zinc-300'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-blue-300' : 'text-zinc-600'
                  }`}
                >
                  {item.index}
                </span>
              </button>
            );
          })}
        </div>

        {/* Memory Collections Folio */}
        <div className="space-y-1 pt-5 border-t border-white/[0.07]">
          <p className="px-3 pb-2 text-[11px] font-medium tracking-wide text-zinc-500">
            Collections
          </p>
          {collections.map((collection, idx) => {
            const isSelected =
              activeSection === 'memories' && activeCollection === collection.id;
            return (
              <button
                key={collection.id}
                type="button"
                onClick={() => {
                  onSelectCollection(collection.id);
                  onCloseMobile();
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 ${
                  isSelected
                    ? 'bg-gradient-to-r from-violet-600/15 to-blue-600/10 text-white font-medium'
                    : 'text-zinc-400 hover:bg-white/[0.035] hover:text-zinc-200'
                }`}
              >
                <span className="flex items-center gap-2.5 truncate">
                  <span className="font-mono text-[10px] tabular-nums text-zinc-600">
                    0{idx + 1}
                  </span>
                  <span className="truncate">{collection.name}</span>
                </span>
                <span className="ml-2 font-mono text-xs tabular-nums text-zinc-500">
                  {collectionCounts[collection.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Compact Vault Readout */}
      <div className="p-4 border-t border-white/[0.08] bg-[#06070B]">
        <div className="grid grid-cols-2 divide-x divide-white/[0.08] rounded-lg border border-white/[0.08] bg-[#0B0D14]">
          <div className="p-3">
            <span className="block text-[11px] text-zinc-500">Indexed</span>
            <span className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-white">
              {totalMemories}
            </span>
          </div>
          <div className="p-3">
            <span className="block text-[11px] text-zinc-500">Favorites</span>
            <span className="mt-0.5 block font-mono text-sm font-medium tabular-nums text-violet-300">
              {favoriteCount}
            </span>
          </div>
        </div>
        <p className="mt-2.5 text-[11px] text-zinc-500 leading-snug">
          Your memories, just one question away.
        </p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block lg:w-[256px] lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarBody}
      </aside>

      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full shadow-2xl">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
