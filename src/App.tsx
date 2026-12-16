/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  INITIAL_COLLECTIONS,
  INITIAL_MEMORIES,
  QUICK_SEARCH_PROMPTS,
  STORY_CHAPTERS,
} from './data/memories';
import type { CollectionId, MemoryItem, NavSection } from './types/memory';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { DashboardView } from './components/views/DashboardView';
import { MyMemoriesView } from './components/views/MyMemoriesView';
import { AISearchView } from './components/views/AISearchView';
import { TimelineView } from './components/views/TimelineView';
import { StorytellerView } from './components/views/StorytellerView';
import { UploadMemoryModal } from './components/UploadMemoryModal';
import { MemoryDetailModal } from './components/MemoryDetailModal';

export default function App() {
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [activeCollection, setActiveCollection] = useState<CollectionId | 'all'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState(
    QUICK_SEARCH_PROMPTS[0].query
  );

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedMemoryId, setSelectedMemoryId] = useState<string | null>(null);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveSection('search');
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  const collectionCounts = useMemo(() => {
    const counts: Record<CollectionId, number> = {
      'college-days': 0,
      travel: 0,
      birthdays: 0,
      friends: 0,
    };
    for (const mem of memories) {
      counts[mem.collection] = (counts[mem.collection] ?? 0) + 1;
    }
    return counts;
  }, [memories]);

  const favoriteCount = useMemo(
    () => memories.filter((m) => m.favorite).length,
    [memories]
  );

  const selectedMemory = useMemo(
    () => memories.find((m) => m.id === selectedMemoryId) ?? null,
    [memories, selectedMemoryId]
  );

  const handleToggleFavorite = (id: string) => {
    setMemories((prev) =>
      prev.map((m) => (m.id === id ? { ...m, favorite: !m.favorite } : m))
    );
  };

  const handleExecuteSearch = (query: string) => {
    setSearchQuery(query);
    setSubmittedQuery(query);
    setActiveSection('search');
  };

  const handleSelectCollection = (collectionId: CollectionId) => {
    setActiveCollection(collectionId);
    setActiveSection('memories');
  };

  const handleSelectSection = (section: NavSection) => {
    if (section === 'memories' && activeSection !== 'memories') {
      setActiveCollection('all');
    }
    setActiveSection(section);
  };

  const handleAddMemory = (newMemory: MemoryItem) => {
    setMemories((prev) => [newMemory, ...prev]);
    setActiveCollection(newMemory.collection);
    setActiveSection('memories');
  };

  const handleNavigateDetail = (direction: 'prev' | 'next') => {
    if (!selectedMemoryId || memories.length === 0) return;
    const idx = memories.findIndex((m) => m.id === selectedMemoryId);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % memories.length
        : (idx - 1 + memories.length) % memories.length;
    setSelectedMemoryId(memories[nextIdx].id);
  };

  return (
    <div className="min-h-screen studio-canvas text-zinc-100 flex">
      <Sidebar
        activeSection={activeSection}
        activeCollection={activeCollection}
        onSelectSection={handleSelectSection}
        onSelectCollection={handleSelectCollection}
        collections={INITIAL_COLLECTIONS}
        collectionCounts={collectionCounts}
        totalMemories={memories.length}
        favoriteCount={favoriteCount}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          activeSection={activeSection}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onOpenUploadModal={() => setIsUploadModalOpen(true)}
          onJumpToSearch={() => setActiveSection('search')}
        />

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 max-w-[1440px] w-full mx-auto">
          {activeSection === 'dashboard' && (
            <DashboardView
              memories={memories}
              collections={INITIAL_COLLECTIONS}
              collectionCounts={collectionCounts}
              prompts={QUICK_SEARCH_PROMPTS}
              searchQuery={searchQuery}
              onSearchQueryChange={setSearchQuery}
              onExecuteSearch={handleExecuteSearch}
              onSelectCollection={handleSelectCollection}
              onViewAllMemories={() => {
                setActiveCollection('all');
                setActiveSection('memories');
              }}
              onSelectMemory={(m) => setSelectedMemoryId(m.id)}
              onToggleFavorite={handleToggleFavorite}
              onOpenUploadModal={() => setIsUploadModalOpen(true)}
            />
          )}

          {activeSection === 'memories' && (
            <MyMemoriesView
              memories={memories}
              collections={INITIAL_COLLECTIONS}
              activeCollection={activeCollection}
              onChangeCollection={setActiveCollection}
              onSelectMemory={(m) => setSelectedMemoryId(m.id)}
              onToggleFavorite={handleToggleFavorite}
              onOpenUploadModal={() => setIsUploadModalOpen(true)}
            />
          )}

          {activeSection === 'search' && (
            <AISearchView
              memories={memories}
              prompts={QUICK_SEARCH_PROMPTS}
              query={searchQuery}
              submittedQuery={submittedQuery}
              onQueryChange={setSearchQuery}
              onSubmitQuery={handleExecuteSearch}
              onSelectMemory={(m) => setSelectedMemoryId(m.id)}
              onToggleFavorite={handleToggleFavorite}
            />
          )}

          {activeSection === 'timeline' && (
            <TimelineView
              memories={memories}
              onSelectMemory={(m) => setSelectedMemoryId(m.id)}
            />
          )}

          {activeSection === 'storyteller' && (
            <StorytellerView
              chapters={STORY_CHAPTERS}
              memories={memories}
              onSelectMemory={(m) => setSelectedMemoryId(m.id)}
            />
          )}
        </main>
      </div>

      <UploadMemoryModal
        isOpen={isUploadModalOpen}
        collections={INITIAL_COLLECTIONS}
        onClose={() => setIsUploadModalOpen(false)}
        onAddMemory={handleAddMemory}
      />

      <MemoryDetailModal
        memory={selectedMemory}
        onClose={() => setSelectedMemoryId(null)}
        onToggleFavorite={handleToggleFavorite}
        onNavigate={handleNavigateDetail}
      />
    </div>
  );
}
