'use client';

import React, { useState } from 'react';
import { Camera, Sparkles, Filter, Calendar, MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'E-Summit' | 'ATL Lab' | 'Field Visit' | 'Sustainability';
  campus: string;
  date: string;
  caption: string;
  aspect: 'wide' | 'tall' | 'square';
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Consortium Hackathon: Smart Cities & Clean Air',
    category: 'Hackathon',
    campus: 'Choithram School, Manik Bagh',
    date: 'August 2025',
    caption: '140 student innovators assembling hardware prototypes during the 36-hour continuous design sprint in the ATL central hall.',
    aspect: 'wide',
  },
  {
    id: 'g-2',
    title: 'Choithram Annual E-Summit & Pitch Arena',
    category: 'E-Summit',
    campus: 'Manik Bagh Auditorium',
    date: 'September 2025',
    caption: 'Student enterprise founders presenting unit economics and circular bio-composites to an auditorium of Indore angel investors.',
    aspect: 'tall',
  },
  {
    id: 'g-3',
    title: 'AgriSense Subsurface Field Testing',
    category: 'Field Visit',
    campus: 'North Campus / Nipania Peri-Urban Farm',
    date: 'October 2025',
    caption: 'Students demonstrating LoRa soil capacitive probes and automated solar irrigation valves to local soybean farmers.',
    aspect: 'square',
  },
  {
    id: 'g-4',
    title: 'ATL Prototyping Workshop & 3D Slicing',
    category: 'ATL Lab',
    campus: 'Atal Tinkering Lab #MP-IND-01',
    date: 'July 2025',
    caption: 'Junior tinkers learning FDM 3D printing, circuit schematic CAD, and soldering techniques under mentor guidance.',
    aspect: 'square',
  },
  {
    id: 'g-5',
    title: 'Venture Boot Camp & Product Costing Clinics',
    category: 'E-Summit',
    campus: 'Choithram International & CAS Wing',
    date: 'November 2025',
    caption: 'Students analyzing bill-of-materials, packaging design, and ESG metrics for circular handloom carryalls and mycelium cushioning.',
    aspect: 'wide',
  },
  {
    id: 'g-6',
    title: 'Campus Good Earth Carbon & Plastic Audit',
    category: 'Sustainability',
    campus: 'All 4 Campuses (Cross-Consortium)',
    date: 'October 2025',
    caption: 'Student eco-taskforces auditing campus cafeteria food waste and launching 100% organic composting protocols.',
    aspect: 'square',
  },
  {
    id: 'g-7',
    title: 'Tirathbai Frugal Science & Textile Upcycling Fair',
    category: 'Field Visit',
    campus: 'Tirathbai Kalachand School',
    date: 'December 2025',
    caption: 'Community open-house where students demonstrated water filtration columns and sold upcycled textile laptop armor.',
    aspect: 'square',
  },
  {
    id: 'g-8',
    title: 'Inclusive Classroom Tactile Geometry Trials',
    category: 'ATL Lab',
    campus: 'Choithram International',
    date: 'September 2025',
    caption: 'Visually impaired students testing the SensoryBloom interactive audio-tactile geometry matrix.',
    aspect: 'square',
  },
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Highlights' },
    { id: 'Hackathon', label: 'Hackathons' },
    { id: 'E-Summit', label: 'E-Summits' },
    { id: 'ATL Lab', label: 'ATL Labs' },
    { id: 'Sustainability', label: 'Good Earth' },
    { id: 'Field Visit', label: 'Field Testing' },
  ];

  const filteredItems =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-surface text-vedic-gold border border-white/[0.08]">
          <Camera className="w-3.5 h-3.5 text-vedic-amber" />
          <span>Living Innovation Archive</span>
          <span className="text-white/[0.15]">/</span>
          <span className="text-titanium-secondary">Photographic Fieldwork</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white">
          Innovation in Action
        </h1>

        <p className="text-sm sm:text-base text-titanium-secondary leading-relaxed font-sans max-w-3xl">
          Preserving authentic moments of hardware tinkering, field validation trials, investor pitch presentations,
          and community sustainability stewardship across the four autonomous campuses of Choithram Educational Society.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`btn-tactile px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                selectedCategory === c.id
                  ? 'bg-vedic-gold/15 text-vedic-light border-vedic-gold/40 shadow-sm'
                  : 'bg-obsidian-surface text-titanium-secondary hover:text-white border-white/[0.06]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className={`p-6 sm:p-7 rounded-3xl bg-obsidian-surface border border-white/[0.07] hover:border-vedic-gold/40 shadow-xl space-y-5 flex flex-col justify-between transition-all ${
              item.aspect === 'wide' ? 'md:col-span-2' : ''
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="px-2.5 py-0.5 rounded bg-obsidian-raised text-vedic-gold font-bold border border-white/[0.06]">
                  {item.category}
                </span>
                <span className="text-titanium-muted flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-vedic-amber" /> {item.date}
                </span>
              </div>

              {/* Graphic Photographic Frame */}
              <div className="h-44 sm:h-56 w-full rounded-2xl bg-gradient-to-br from-obsidian-card via-obsidian-raised to-[#07090E] border border-white/[0.06] flex flex-col items-center justify-center p-6 text-center space-y-3 relative overflow-hidden group">
                <div className="w-12 h-12 rounded-xl bg-obsidian-surface border border-white/[0.08] flex items-center justify-center text-vedic-gold group-hover:scale-110 group-hover:border-vedic-gold/50 transition-all shadow-md">
                  <Camera className="w-5 h-5" />
                </div>
                <div className="text-sm font-serif font-bold text-white tracking-wide max-w-sm">
                  {item.title}
                </div>
                <div className="text-[11px] font-mono text-titanium-muted flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-vedic-gold" />
                  {item.campus}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed font-sans pt-1">
                {item.caption}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.05] text-[11px] font-mono text-titanium-muted">
              Documented & Archived by SIC Consortium Media Wing
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
