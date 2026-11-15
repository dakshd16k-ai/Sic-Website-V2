'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowDown, ShieldCheck } from 'lucide-react';

interface CampusHeroProps {
  name: string;
  shortName: string;
  motto?: string;
  logoSrc?: string;
  deanName?: string;
}

export default function CampusHero({
  name,
  shortName,
  motto,
  logoSrc = '/assets/choithram-logo.png',
  deanName = 'Mr. Vishal Sanwatsar',
}: CampusHeroProps) {
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 100;
      const y = (e.clientY / window.innerHeight) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen w-full flex flex-col justify-between items-center relative text-center px-4 py-8 sm:py-12 select-none">
      {/* Top Navigation & Universal Dean Micro-Sanctuary */}
      <div className="w-full max-w-7xl mx-auto flex items-center justify-between z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono text-titanium-muted hover:text-white transition-colors bg-obsidian-surface/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/[0.08] hover:border-vedic-gold/40"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-vedic-gold" />
          <span>Back to Consortium Apex</span>
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-mono bg-obsidian-card/90 text-titanium-secondary border border-white/[0.06]">
            <ShieldCheck className="w-3 h-3 text-vedic-gold" />
            Dean SIC: <strong className="text-white">{deanName}</strong>
          </span>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-vedic-gold/10 text-vedic-gold border border-vedic-gold/30">
            {shortName.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Center Stage: Official Crest + Monumental School Name + Sanskrit Motto */}
      <div className="space-y-6 max-w-4xl mx-auto z-10 flex flex-col items-center my-auto py-8">
        {/* Official School Crest Emblem */}
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/[0.04] border border-white/[0.12] flex items-center justify-center p-3.5 shadow-[0_0_50px_rgba(217,119,6,0.15)] backdrop-blur-md">
          <Image
            src={logoSrc}
            alt={`${name} Crest`}
            width={88}
            height={88}
            className="w-full h-full object-contain filter drop-shadow"
            priority
          />
        </div>

        {/* Monumental School Name with Dynamic Kinetic Glint */}
        <h1
          className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight leading-tight text-transparent bg-clip-text"
          style={{
            backgroundImage: `radial-gradient(circle 420px at ${mousePos.x}% ${mousePos.y}%, #FFFFFF 25%, #D97706 65%, #94A3B8 100%)`,
            textShadow: '0 0 60px rgba(217, 119, 6, 0.2)',
          }}
        >
          {name}
        </h1>

        {/* Clean Sanskrit Motto / Institutional Aspiration (Pins Removed) */}
        {motto && (
          <p className="text-xs sm:text-sm font-serif italic text-amber-200/70 tracking-widest pt-1 max-w-xl">
            {motto}
          </p>
        )}
      </div>

      {/* Subtle Scroll Down Prompt */}
      <Link
        href="#cells-enterprise"
        aria-label="Scroll to Operational Wings and Enterprise"
        className="flex flex-col items-center gap-2 text-titanium-muted hover:text-vedic-gold transition-colors group z-10 pt-4"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-titanium-faint group-hover:text-titanium-secondary transition-colors">
          Scroll to Explore Chapter
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-vedic-gold group-hover:translate-y-0.5 transition-transform" />
      </Link>
    </section>
  );
}
