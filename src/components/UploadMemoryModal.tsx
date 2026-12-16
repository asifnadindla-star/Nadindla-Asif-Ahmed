import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Upload, X } from 'lucide-react';
import type { CollectionId, MemoryCollection, MemoryItem } from '../types/memory';

interface UploadMemoryModalProps {
  isOpen: boolean;
  collections: MemoryCollection[];
  onClose: () => void;
  onAddMemory: (memory: MemoryItem) => void;
}

export function UploadMemoryModal({
  isOpen,
  collections,
  onClose,
  onAddMemory,
}: UploadMemoryModalProps) {
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('2026-12-16');
  const [collection, setCollection] = useState<CollectionId>('travel');
  const [peopleInput, setPeopleInput] = useState('');
  const [story, setStory] = useState('');
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFile = (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const formatDisplayDate = (isoDate: string) => {
    const parsed = new Date(`${isoDate}T12:00:00`);
    if (Number.isNaN(parsed.getTime())) return isoDate;
    return parsed.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCollection =
      collections.find((c) => c.id === collection) ?? collections[0];
    const cleanTitle = title.trim() || 'Untitled Moment';
    const cleanLocation = location.trim() || 'Personal Archive';
    const cleanStory =
      story.trim() ||
      `Added to ${selectedCollection.name} on ${formatDisplayDate(date)}.`;
    const people = peopleInput
      .split(',')
      .map((p) => p.trim())
      .filter(Boolean);

    const newMemory: MemoryItem = {
      id: `mem-${Date.now()}`,
      title: cleanTitle,
      story: cleanStory,
      date,
      displayDate: formatDisplayDate(date),
      location: cleanLocation,
      collection,
      collectionLabel: selectedCollection.name,
      imageUrl: previewUrl || selectedCollection.coverImage,
      people,
      camera: 'Uploaded Frame',
      keywords: [
        ...cleanTitle.toLowerCase().split(/\s+/),
        ...cleanLocation.toLowerCase().split(/\s+/),
        selectedCollection.name.toLowerCase(),
        ...people.map((p) => p.toLowerCase()),
      ],
      favorite: false,
    };

    onAddMemory(newMemory);
    setTitle('');
    setLocation('');
    setPeopleInput('');
    setStory('');
    setPreviewUrl('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="upload-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-xl border border-white/[0.12] bg-[#0B0D14] p-6 sm:p-7 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="font-mono text-[11px] text-violet-300">
              Archive Ingestion
            </p>
            <h2
              id="upload-modal-title"
              className="mt-1 font-serif text-2xl text-white"
            >
              Upload Memories
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close upload dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className={`relative rounded-xl border border-dashed transition-colors p-5 text-center ${
              isDragging
                ? 'border-violet-400 bg-violet-500/10'
                : 'border-white/15 bg-[#050508] hover:border-white/25'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={(e) => handleFile(e.target.files?.[0])}
              className="sr-only"
            />

            {previewUrl ? (
              <div className="space-y-3">
                <img
                  src={previewUrl}
                  alt="Selected memory preview"
                  className="mx-auto max-h-44 rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-medium text-blue-300 hover:text-blue-200"
                >
                  Choose a different photo
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center py-3 focus-visible:outline-none"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/25 to-blue-600/25 border border-violet-400/30 text-violet-200">
                  <ImagePlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <span className="mt-3 text-sm font-medium text-zinc-200">
                  Drop a photograph here, or browse files
                </span>
                <span className="mt-1 text-xs text-zinc-500">
                  JPG, PNG, or WEBP · Optional for quick preview
                </span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="mem-title"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
              >
                Memory Title
              </label>
              <input
                id="mem-title"
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Sunset ferry across Puget Sound"
                className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mem-collection"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
              >
                Collection
              </label>
              <select
                id="mem-collection"
                value={collection}
                onChange={(e) => setCollection(e.target.value as CollectionId)}
                className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white focus:border-violet-400 focus:outline-none"
              >
                {collections.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="mem-location"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
              >
                Location
              </label>
              <input
                id="mem-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Seattle, Washington"
                className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="mem-date"
                className="block text-xs font-medium text-zinc-300 mb-1.5"
              >
                Date
              </label>
              <input
                id="mem-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm font-mono text-white focus:border-violet-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="mem-people"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              People in this memory
            </label>
            <input
              id="mem-people"
              type="text"
              value={peopleInput}
              onChange={(e) => setPeopleInput(e.target.value)}
              placeholder="Comma separated, e.g. Maya Patel, Liam Vance"
              className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="mem-story"
              className="block text-xs font-medium text-zinc-300 mb-1.5"
            >
              Story or context note
            </label>
            <textarea
              id="mem-story"
              rows={3}
              value={story}
              onChange={(e) => setStory(e.target.value)}
              placeholder="What made this moment worth remembering?"
              className="w-full rounded-lg bg-[#050508] border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-violet-400 focus:outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/[0.08]">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-white/[0.1] px-4 py-2 text-xs font-medium text-zinc-300 hover:bg-white/[0.05] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2 text-xs sm:text-sm font-medium text-white hover:from-violet-500 hover:to-blue-500 transition-colors"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save to Archive</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
