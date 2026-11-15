import React from 'react';
import Link from 'next/link';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, getCampusUrl } from '../lib/slugs';
import { ArrowLeft, Building2 } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-8 font-sans">
      <div className="w-16 h-16 rounded-2xl bg-obsidian-card border border-white/[0.08] text-vedic-gold font-mono font-bold text-2xl flex items-center justify-center mx-auto shadow-inner">
        404
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white">
          Institution or Ledger Node Not Found
        </h1>
        <p className="text-sm text-titanium-secondary max-w-md mx-auto">
          The route requested does not correspond to any registered campus sanctuary or consortium page.
        </p>
      </div>

      <div className="p-6 rounded-3xl bg-obsidian-surface border border-white/[0.08] max-w-lg mx-auto space-y-3 text-left">
        <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-wider">
          Valid Autonomous Consortium Campuses:
        </div>
        <div className="grid grid-cols-1 gap-2 font-mono">
          {CANONICAL_CAMPUS_SLUGS.map((slug) => {
            const brief = CAMPUS_BRIEFS[slug];
            return (
              <Link
                key={slug}
                href={getCampusUrl(slug)}
                className="p-3.5 rounded-xl bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.06] flex items-center justify-between text-xs text-titanium-primary hover:text-white transition-colors"
              >
                <span className="font-sans font-medium">{brief.displayName}</span>
                <span className="text-[10px] text-vedic-gold font-bold">{brief.shortCode}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div>
        <Link
          href="/"
          className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-mono font-semibold text-black bg-vedic-gold hover:bg-amber-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Consortium Apex Home
        </Link>
      </div>
    </div>
  );
}
