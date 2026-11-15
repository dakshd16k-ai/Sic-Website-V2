import React from 'react';
import Link from 'next/link';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, getCampusUrl } from '../lib/slugs';
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-[#050608] border-t border-white/[0.07] z-10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Col 1 & 2: Brand & Council */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-obsidian-card border border-white/[0.1] flex items-center justify-center text-vedic-gold font-serif font-bold text-lg shadow-inner">
                SIC
              </div>
              <div>
                <span className="font-serif font-bold text-white text-base block">
                  School Innovation Council
                </span>
                <span className="text-xs font-mono text-titanium-muted">
                  Choithram Educational Society · Apex Council
                </span>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-titanium-secondary max-w-sm font-sans">
              The unified School Innovation Council (SIC) platform fostering an ecosystem of Ideation,
              Innovation, and Entrepreneurship across four autonomous school campuses in Indore.
            </p>

            <div className="flex flex-wrap gap-2 pt-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-obsidian-surface text-titanium-secondary border border-white/[0.06]">
                <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
                Dean SIC: Mr. Vishal Sanwatsar
              </span>
            </div>
          </div>

          {/* Col 3: Autonomous Campuses */}
          <div className="space-y-3 font-mono">
            <h4 className="text-[10px] font-bold text-vedic-gold tracking-widest uppercase">
              The Four Campuses
            </h4>
            <ul className="space-y-2 text-xs">
              {CANONICAL_CAMPUS_SLUGS.map((slug) => {
                const brief = CAMPUS_BRIEFS[slug];
                return (
                  <li key={slug}>
                    <Link
                      href={getCampusUrl(slug)}
                      className="text-titanium-secondary hover:text-white transition-colors flex items-center justify-between group"
                    >
                      <span className="font-sans">{brief.displayName.replace('Choithram School, ', '')}</span>
                      <span className="text-[10px] text-titanium-muted group-hover:text-vedic-gold font-mono">
                        {brief.shortCode}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Col 4: Secretariat & Contact */}
          <div className="space-y-3 font-mono">
            <h4 className="text-[10px] font-bold text-vedic-gold tracking-widest uppercase">
              Secretariat
            </h4>
            <div className="space-y-2.5 text-xs text-titanium-secondary">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-vedic-gold mt-0.5 shrink-0" />
                <span className="font-sans leading-tight">Choithram School, Manik Bagh Road, Indore, MP 452014</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-vedic-amber shrink-0" />
                <a href="mailto:sic@choithramschool.com" className="hover:text-white underline underline-offset-4">
                  sic@choithramschool.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-cell-earth shrink-0" />
                <a href="tel:+917312475254" className="hover:text-white">
                  +91-731-2475254
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-titanium-muted gap-4">
          <p>
            © {new Date().getFullYear()} School Innovation Council — Choithram Educational Society.
          </p>
          <p className="flex items-center gap-3">
            <span>NEP 2020 Aligned</span>
            <span>·</span>
            <span>MoE Innovation Cell</span>
            <span>·</span>
            <span>CBSE Affiliated</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
