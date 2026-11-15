'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Calendar, MapPin, Users } from 'lucide-react';

export interface GalleryPhoto {
  id: string;
  campus: string;
  campusSlug: string;
  image: string;
  title: string;
  caption: string;
  date: string;
  studentFocus: string;
  tags: string[];
}

interface CinemaPhotoLightboxProps {
  photos: GalleryPhoto[];
}

export default function CinemaPhotoLightbox({ photos }: CinemaPhotoLightboxProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % photos.length);
  };

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + photos.length) % photos.length);
  };

  const handleClose = () => {
    setSelectedIndex(null);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <>
      {/* 4 Photo Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {photos.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setSelectedIndex(idx)}
            className="group rounded-2xl bg-obsidian-card/80 border border-white/[0.08] hover:border-vedic-gold/40 overflow-hidden flex flex-col cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
          >
            {/* Photo Container */}
            <div className="relative h-52 w-full bg-obsidian-surface overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080B] via-transparent to-transparent opacity-60" />

              {/* Hover Badge */}
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 backdrop-blur-md p-1.5 rounded-lg border border-white/20 text-white">
                <Maximize2 className="w-3.5 h-3.5 text-vedic-gold" />
              </div>
            </div>

            {/* Campus Name & Caption */}
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-vedic-gold block">
                  {item.campus}
                </span>
                <h4 className="text-sm font-serif font-bold text-white group-hover:text-vedic-light transition-colors mt-0.5">
                  {item.title}
                </h4>
                <p className="text-[11px] text-titanium-secondary font-sans leading-relaxed mt-1 line-clamp-2">
                  {item.caption}
                </p>
              </div>

              <div className="pt-2 border-t border-white/[0.05] flex items-center justify-between text-[10px] font-mono text-titanium-muted">
                <span>{item.date}</span>
                <span className="text-vedic-gold group-hover:translate-x-0.5 transition-transform">
                  Inspect Moment →
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ═══ CINEMATIC LIGHTBOX MODAL ═══ */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/90 backdrop-blur-2xl animate-fadeIn"
          onClick={handleClose}
        >
          {/* Main Modal Surface */}
          <div
            className="relative w-full max-w-5xl rounded-3xl bg-obsidian-card border border-white/[0.12] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              aria-label="Close Cinema View"
              className="absolute top-4 right-4 z-40 p-2 rounded-full bg-black/60 border border-white/10 text-titanium-secondary hover:text-white hover:bg-black/80 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Previous & Next Controls */}
            <button
              onClick={handlePrev}
              aria-label="Previous Moment"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/90 transition-colors hidden md:block"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Moment"
              className="absolute right-4 md:right-[380px] top-1/2 -translate-y-1/2 z-40 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:bg-black/90 transition-colors hidden md:block"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Left: High-Res Image Theater */}
            <div className="relative flex-1 min-h-[300px] md:min-h-[500px] bg-black flex items-center justify-center overflow-hidden">
              <Image
                src={activePhoto.image}
                alt={activePhoto.title}
                fill
                className="object-contain"
                priority
              />
            </div>

            {/* Right: Technical Metadata & Case Notes */}
            <div className="w-full md:w-[380px] bg-obsidian-surface border-t md:border-t-0 md:border-l border-white/[0.08] p-6 sm:p-8 flex flex-col justify-between overflow-y-auto space-y-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-obsidian-card border border-white/[0.08] text-[10px] font-mono text-vedic-gold tracking-wider uppercase">
                  <Sparkles className="w-3 h-3 text-vedic-amber" />
                  <span>Archived Campus Moment</span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-tight">
                    {activePhoto.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs font-mono text-titanium-secondary mt-1">
                    <MapPin className="w-3.5 h-3.5 text-vedic-gold shrink-0" />
                    <span>{activePhoto.campus}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
                  {activePhoto.caption}
                </p>

                {/* Technical Ledger Strip */}
                <div className="space-y-2.5 pt-4 border-t border-white/[0.06] text-xs font-mono">
                  <div className="flex items-center justify-between text-titanium-muted">
                    <span>Session:</span>
                    <span className="text-white font-semibold">{activePhoto.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-titanium-muted">
                    <span>Student Focus:</span>
                    <span className="text-vedic-light">{activePhoto.studentFocus}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activePhoto.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.04] text-titanium-muted border border-white/[0.06]"
                    >
                      #{t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Navigation Counter */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-titanium-muted">
                <span>
                  Moment {selectedIndex !== null ? selectedIndex + 1 : 1} of {photos.length}
                </span>
                <span className="text-[10px]">Use ← / → keys</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
