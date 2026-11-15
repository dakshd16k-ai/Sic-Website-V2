import React from 'react';
import { getInnoVerseConfig, getUniversalDean } from '../../lib/db/repository';
import { Award, Sparkles, Calendar, CheckCircle2, Trophy, ArrowRight, ShieldCheck, FileText } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'InnoVerse 2026 — Annual Consortium Innovation Championship',
  description:
    'InnoVerse is the annual flagship competition uniting Choithram Manik Bagh, North Campus, Choithram International, and Tirathbai Kalachand under Dean SIC Mr. Vishal Sanwatsar.',
};

export default function InnoVersePage() {
  const config = getInnoVerseConfig();
  const dean = getUniversalDean();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 space-y-16">
      {/* Hero Header */}
      <div className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-surface text-vedic-gold border border-white/[0.08]">
          <Award className="w-3.5 h-3.5 text-vedic-amber" />
          <span>Consortium Championship {config.year}</span>
          <span className="text-white/[0.15]">/</span>
          <span className="text-titanium-secondary">{config.edition}</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white leading-tight">
          InnoVerse: <span className="text-vedic-gold italic">Viksit Bharat</span> @ 2047
        </h1>

        <p className="text-base sm:text-lg text-titanium-secondary leading-relaxed font-sans max-w-3xl">
          {config.description}
        </p>

        {/* Grand Jury Dean Bar */}
        <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-vedic-gold shrink-0" />
            <div>
              <span className="text-titanium-muted block text-[10px] uppercase">President of the Grand Jury:</span>
              <strong className="text-white text-sm">{config.grandJuryDean}</strong> (Dean SIC)
            </div>
          </div>
          <div className="text-titanium-muted sm:text-right">
            Non-Dilutive Prototype Grant Pool:{' '}
            <strong className="text-vedic-amber text-sm font-bold">₹2,75,000</strong>
          </div>
        </div>
      </div>

      {/* 4 Competition Arenas */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider">
            Competition Arenas
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Championship Tracks
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans">
            Students compete within dedicated domains aligned with the three council cells.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {config.tracks.map((track) => {
            const badgeColor =
              track.cellAlignment === 'I-Cell'
                ? 'border-cell-i/30 text-cell-i-text bg-cell-i/10'
                : track.cellAlignment === 'E-Cell'
                ? 'border-vedic-gold/30 text-vedic-light bg-vedic-gold/10'
                : 'border-cell-earth/30 text-cell-earth-text bg-cell-earth/10';

            return (
              <div
                key={track.id}
                className="p-7 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.07] hover:border-vedic-gold/40 shadow-xl space-y-6 flex flex-col justify-between transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border ${badgeColor}`}>
                      {track.cellAlignment}
                    </span>
                    <span className="text-[11px] text-titanium-muted">{track.eligibility}</span>
                  </div>

                  <h3 className="text-xl font-serif font-bold text-white">{track.title}</h3>
                  <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed font-sans">
                    {track.tagline}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-white/[0.05]">
                    <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
                      Target Problem Statements:
                    </div>
                    <ul className="space-y-1.5 text-xs text-titanium-secondary font-sans">
                      {track.problemStatements.map((ps, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-vedic-gold font-mono">•</span>
                          <span>{ps}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                  <span className="font-semibold text-vedic-amber flex items-center gap-1.5">
                    <Trophy className="w-4 h-4 text-vedic-gold" /> {track.awards}
                  </span>
                  <a
                    href="mailto:sic@choithramschool.com?subject=InnoVerse%20Abstract%20Submission"
                    className="btn-tactile text-xs font-semibold text-vedic-gold hover:text-white flex items-center gap-1"
                  >
                    Submit Abstract <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timeline Section */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-cell-i-text uppercase tracking-wider">
            Season Calendar
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            InnoVerse 2026 Timeline & Milestone Gates
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {config.timeline.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border ${
                item.status === 'active'
                  ? 'bg-obsidian-card border-vedic-gold/40 shadow-xl'
                  : item.status === 'completed'
                  ? 'bg-obsidian-surface/60 border-white/[0.05] opacity-75'
                  : 'bg-obsidian-surface border-white/[0.07]'
              } space-y-3 font-mono`}
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-titanium-muted">STAGE 0{idx + 1}</span>
                <span
                  className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                    item.status === 'active'
                      ? 'bg-vedic-gold text-black'
                      : item.status === 'completed'
                      ? 'bg-cell-earth/20 text-cell-earth'
                      : 'bg-obsidian-raised text-titanium-muted'
                  }`}
                >
                  {item.status}
                </span>
              </div>
              <div className="text-xs font-bold text-vedic-amber">{item.date}</div>
              <h4 className="text-sm font-sans font-bold text-white leading-snug">{item.phase}</h4>
              <p className="text-xs text-titanium-secondary leading-relaxed font-sans">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
