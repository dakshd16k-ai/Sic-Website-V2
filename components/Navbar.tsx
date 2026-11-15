'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Sparkles, Building2, ShieldCheck, ArrowRight, Activity } from 'lucide-react';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, getCampusUrl } from '../lib/slugs';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCampusDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#07080B]/90 backdrop-blur-xl border-b border-white/[0.07] shadow-[0_4px_30px_rgba(0,0,0,0.8)]'
          : 'bg-[#07080B]/50 backdrop-blur-md border-b border-white/[0.04]'
      }`}
    >
      {/* Micro-Telemetry Banner */}
      <div className="hidden md:flex items-center justify-between px-6 py-1 border-b border-white/[0.04] bg-[#07080B]/80 text-[10px] font-mono tracking-wider text-titanium-muted">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-vedic-amber">
            <span className="w-1.5 h-1.5 rounded-full bg-vedic-amber animate-pulse"></span>
            APEX CONSORTIUM ACTIVE
          </span>
          <span className="text-white/[0.1]">/</span>
          <span>4 AUTONOMOUS CAMPUSES</span>
          <span className="text-white/[0.1]">/</span>
          <span className="text-titanium-secondary">DEAN SIC: MR. VISHAL SANWATSAR</span>
        </div>
        <div className="flex items-center gap-4 text-titanium-muted">
          <span>ATAL INNOVATION MISSION #MP-IND-01</span>
          <span className="text-white/[0.1]">/</span>
          <span>MOE INNOVATION CELL (MIC)</span>
          <span className="text-white/[0.1]">/</span>
          <span className="text-vedic-gold">NEP 2020 MANDATE</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Sacred Brand Mark */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-obsidian-card border border-white/[0.1] flex items-center justify-center text-white font-serif font-bold text-base sm:text-lg group-hover:border-vedic-gold/60 transition-colors shadow-inner">
              <span className="text-vedic-gold">श</span>
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-vedic-gold border-2 border-[#07080B]"></span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold tracking-tight text-base sm:text-lg text-white group-hover:text-vedic-light transition-colors flex items-center gap-2">
                School Innovation Council
              </span>
              <span className="text-[10px] font-mono tracking-widest uppercase text-titanium-muted">
                Choithram Educational Society · Apex
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/#ecosystem"
              className="text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors"
            >
              The Three Cells
            </Link>

            {/* Campuses Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setCampusDropdownOpen(true)}
              onMouseLeave={() => setCampusDropdownOpen(false)}
            >
              <button
                type="button"
                className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors py-2"
                onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
              >
                Campuses
                <ChevronDown
                  className={`w-3 h-3 text-titanium-muted group-hover:text-vedic-gold transition-transform duration-200 ${
                    campusDropdownOpen ? 'rotate-180 text-vedic-gold' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu */}
              <div
                className={`absolute left-0 mt-1 w-80 rounded-xl bg-obsidian-surface/95 backdrop-blur-2xl border border-white/[0.1] shadow-2xl p-2 transition-all duration-150 ${
                  campusDropdownOpen
                    ? 'opacity-100 translate-y-0 visible pointer-events-auto'
                    : 'opacity-0 translate-y-1 invisible pointer-events-none'
                }`}
              >
                <div className="text-[9px] font-mono font-semibold tracking-widest text-vedic-gold uppercase px-3 py-1.5 border-b border-white/[0.05]">
                  4 Autonomous Institutions · Local Enterprises
                </div>
                {CANONICAL_CAMPUS_SLUGS.map((slug) => {
                  const brief = CAMPUS_BRIEFS[slug];
                  return (
                    <Link
                      key={slug}
                      href={getCampusUrl(slug)}
                      onClick={() => setCampusDropdownOpen(false)}
                      className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-obsidian-raised transition-colors group/item"
                    >
                      <div className="w-7 h-7 rounded bg-obsidian-card border border-white/[0.07] flex items-center justify-center font-mono text-xs font-bold text-titanium-secondary group-hover/item:text-vedic-gold group-hover/item:border-vedic-gold/40">
                        {brief.shortCode}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xs font-semibold text-titanium-primary group-hover/item:text-white">
                          {brief.displayName}
                        </span>
                        <span className="text-[10px] text-titanium-muted">
                          {brief.schoolType}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

            <Link
              href="/wall"
              className="text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-vedic-amber" />
              Innovation Wall
            </Link>

            <Link
              href="/innoverse"
              className="text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors"
            >
              InnoVerse 2026
            </Link>

            <Link
              href="/council"
              className="text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors"
            >
              Apex Council
            </Link>

            <Link
              href="/gallery"
              className="text-xs font-mono uppercase tracking-wider text-titanium-secondary hover:text-white transition-colors"
            >
              Living Gallery
            </Link>

            <Link
              href="/portal"
              className="text-xs font-mono uppercase tracking-wider text-vedic-gold hover:text-white transition-colors flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-vedic-amber" />
              Portal
            </Link>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/wall"
              className="btn-tactile px-4 py-2 rounded-lg text-xs font-mono font-semibold uppercase tracking-wider text-white bg-obsidian-raised hover:bg-obsidian-hover border border-white/[0.1] hover:border-vedic-gold/50 flex items-center gap-2"
            >
              <span>Explore Wall</span>
              <ArrowRight className="w-3 h-3 text-vedic-gold" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg text-titanium-secondary hover:text-white hover:bg-obsidian-raised transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-obsidian-surface/98 backdrop-blur-2xl border-b border-white/[0.08] px-5 py-6 space-y-5">
          <div className="flex flex-col space-y-3">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-white py-1 flex items-center justify-between"
            >
              <span>Home</span>
              <span className="text-[10px] font-mono text-titanium-muted">Apex Portal</span>
            </Link>
            <Link
              href="/wall"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-titanium-primary hover:text-white py-1 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-vedic-amber" />
                Master Innovation Wall
              </span>
              <span className="text-[10px] font-mono text-vedic-gold">Live Registry</span>
            </Link>
            <Link
              href="/innoverse"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-titanium-secondary hover:text-white py-1"
            >
              InnoVerse 2026 Championship
            </Link>
            <Link
              href="/council"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-titanium-secondary hover:text-white py-1"
            >
              Apex Council & Governance
            </Link>
            <Link
              href="/gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-titanium-secondary hover:text-white py-1"
            >
              Living Innovation Gallery
            </Link>
            <Link
              href="/portal"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-titanium-primary hover:text-white py-1 flex items-center justify-between"
            >
              <span className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-vedic-gold" />
                Contributor Portal
              </span>
              <span className="text-[10px] font-mono text-vedic-gold">RBAC Console</span>
            </Link>
          </div>

          <div className="pt-3 border-t border-white/[0.06]">
            <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-widest mb-2.5">
              4 Autonomous Campuses
            </div>
            <div className="grid grid-cols-1 gap-2">
              {CANONICAL_CAMPUS_SLUGS.map((slug) => {
                const brief = CAMPUS_BRIEFS[slug];
                return (
                  <Link
                    key={slug}
                    href={getCampusUrl(slug)}
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-3 rounded-lg bg-obsidian-card border border-white/[0.06] text-xs font-medium text-titanium-primary hover:text-vedic-light flex items-center justify-between"
                  >
                    <span>{brief.displayName}</span>
                    <span className="font-mono text-[10px] text-vedic-gold">{brief.shortCode}</span>
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="pt-2 text-center text-[10px] font-mono text-titanium-muted">
            Universal Dean: Mr. Vishal Sanwatsar
          </div>
        </div>
      )}
    </header>
  );
}
