'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function KineticHeroSIC() {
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
    <section className="h-screen w-full flex flex-col items-center justify-center relative text-center px-4 overflow-hidden select-none">
      <div className="space-y-6 max-w-4xl mx-auto z-10 flex flex-col items-center">
        {/* Monumental Centered "SIC" with Dynamic Kinetic Glint */}
        <div className="relative inline-block">
          <h1
            className="text-8xl sm:text-9xl md:text-[12rem] lg:text-[14rem] font-serif font-bold tracking-wider leading-none text-transparent bg-clip-text"
            style={{
              backgroundImage: `radial-gradient(circle 380px at ${mousePos.x}% ${mousePos.y}%, #FFFFFF 20%, #D97706 60%, #94A3B8 100%)`,
              textShadow: '0 0 80px rgba(217, 119, 6, 0.18)',
            }}
          >
            SIC
          </h1>
        </div>

        {/* Clean Institutional Subtitle: "School Innovation Council" */}
        <div className="space-y-2 flex flex-col items-center">
          <p className="text-base sm:text-lg md:text-2xl font-serif text-white tracking-wide font-medium">
            School Innovation Council
          </p>

          {/* Sanskrit Micro-Motto for Cultural Gravitas */}
          <p className="text-[11px] sm:text-xs font-serif italic text-titanium-muted tracking-widest text-amber-200/60 pt-0.5">
            ज्ञानं परमं बलम् · विद्या ददाति विनयम्
          </p>
        </div>
      </div>

      {/* Subtle Scroll Down Prompt */}
      <Link
        href="#campuses"
        aria-label="Scroll to Campuses"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-titanium-muted hover:text-vedic-gold transition-colors group z-10"
      >
        <span className="text-[10px] font-mono uppercase tracking-widest text-titanium-faint group-hover:text-titanium-secondary transition-colors">
          Scroll to Explore
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce text-vedic-gold group-hover:translate-y-0.5 transition-transform" />
      </Link>
    </section>
  );
}
