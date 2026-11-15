'use client';

import React, { useState } from 'react';
import { Lightbulb, Wrench, Rocket, Sparkles } from 'lucide-react';

interface Pillar {
  id: string;
  number: string;
  title: string;
  hindiTitle: string;
  tagline: string;
  description: string;
  color: string;
  borderColor: string;
  bgColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PILLARS: Pillar[] = [
  {
    id: 'ideation',
    number: '01',
    title: 'Ideation',
    hindiTitle: 'विचार',
    tagline: 'Design Thinking & Problem Discovery',
    description:
      'Cultivating curiosity, empathy, and scientific temperament to identify real challenges worth solving in local communities and industry.',
    color: 'text-indigo-400',
    borderColor: 'border-indigo-500/30 hover:border-indigo-400/60',
    bgColor: 'bg-indigo-500/10',
    icon: Lightbulb,
  },
  {
    id: 'innovation',
    number: '02',
    title: 'Innovation',
    hindiTitle: 'सृजन',
    tagline: 'ATL Hardware & Technical Prototyping',
    description:
      'Transforming concepts into tangible working models, electronics, and software inside world-class Atal Tinkering Labs across our campuses.',
    color: 'text-vedic-gold',
    borderColor: 'border-amber-500/30 hover:border-amber-400/60',
    bgColor: 'bg-amber-500/10',
    icon: Wrench,
  },
  {
    id: 'entrepreneurship',
    number: '03',
    title: 'Entrepreneurship',
    hindiTitle: 'उद्यम',
    tagline: 'Student-Run Ventures & Real Impact',
    description:
      'Equipping students with business planning, unit economics, and mentorship to bring prototypes to market through campus-born enterprises.',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-500/30 hover:border-emerald-400/60',
    bgColor: 'bg-emerald-500/10',
    icon: Rocket,
  },
];

export default function SICVisionAnimation() {
  const [activePillar, setActivePillar] = useState<string>('innovation');

  return (
    <div className="space-y-12">
      {/* Visual Dynamic Flow Diagram */}
      <div className="relative p-6 sm:p-10 rounded-3xl bg-obsidian-surface/60 border border-white/[0.08] backdrop-blur-xl overflow-hidden">
        {/* Subtle Decorative Ambient Beam */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* The 3 Connected Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            const isActive = activePillar === pillar.id;

            return (
              <div
                key={pillar.id}
                onClick={() => setActivePillar(pillar.id)}
                className={`relative rounded-2xl p-6 transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? `${pillar.borderColor} bg-obsidian-raised shadow-2xl scale-[1.02]`
                    : 'border-white/[0.06] bg-obsidian-card/60 hover:bg-obsidian-card hover:border-white/[0.15]'
                }`}
              >
                {/* Connecting arrow indicator for desktop */}
                {idx < 2 && (
                  <div className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-obsidian-surface border border-white/[0.1] items-center justify-center text-titanium-muted">
                    <span className="text-xs">→</span>
                  </div>
                )}

                {/* Top Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${pillar.bgColor} flex items-center justify-center ${pillar.color}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono tracking-widest text-titanium-muted block">
                      PHASE {pillar.number}
                    </span>
                    <span className="text-xs font-serif font-bold text-vedic-gold">
                      {pillar.hindiTitle}
                    </span>
                  </div>
                </div>

                {/* Title & Tagline */}
                <h4 className="text-xl font-serif font-bold text-white mb-1">
                  {pillar.title}
                </h4>
                <p className={`text-xs font-mono mb-3 ${pillar.color}`}>
                  {pillar.tagline}
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed font-sans">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Official Vision Quote Block */}
        <div className="mt-10 pt-8 border-t border-white/[0.06] text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-vedic-gold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SIC Institutional Mandate</span>
          </div>
          <blockquote className="text-base sm:text-xl font-serif italic text-white/90 leading-relaxed">
            &ldquo;To nurture young scientific minds and allow them to grow into{' '}
            <span className="text-vedic-gold not-italic font-medium">harbingers of change</span> in
            society — by upholding and fostering a culture of Ideation, Innovation, and
            Entrepreneurship.&rdquo;
          </blockquote>
          <cite className="block text-xs font-mono text-titanium-muted not-italic uppercase tracking-wider">
            — School Innovation Council, Choithram Educational Society
          </cite>
        </div>
      </div>
    </div>
  );
}
