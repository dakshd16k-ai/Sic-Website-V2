import React from 'react';
import { getApexLeadership, getCampuses } from '../../lib/db/repository';
import { ShieldCheck, Award, BookOpen, Building2, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { getCampusUrl } from '../../lib/slugs';

export const metadata = {
  title: 'Apex Leadership & Council — School Innovation Council',
  description:
    'Governance structure and leadership registry of the School Innovation Council, Choithram Educational Society. Featuring universal Dean SIC Mr. Vishal Sanwatsar.',
};

export default function CouncilPage() {
  const leadership = getApexLeadership();
  const campuses = getCampuses();
  const dean = leadership.find((l) => l.roleCategory === 'Universal Dean');
  const others = leadership.filter((l) => l.roleCategory !== 'Universal Dean');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 space-y-16">
      {/* Page Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-surface text-vedic-gold border border-white/[0.08]">
          <ShieldCheck className="w-3.5 h-3.5 text-vedic-amber" />
          <span>Consortium Governance Charter</span>
          <span className="text-white/[0.15]">/</span>
          <span className="text-titanium-secondary">Dual-Layer Model</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white">
          The Apex Council
        </h1>

        <p className="text-sm sm:text-base text-titanium-secondary leading-relaxed font-sans max-w-3xl">
          The School Innovation Council (SIC) operates on a constitutional dual-layer architecture designed to prevent
          bureaucratic friction: a unified Apex Council provides strategic direction, accreditation standards, and national
          compliance, while four autonomous school chapters execute local prototyping, mentoring, and student enterprise operations.
        </p>
      </div>

      {/* The Universal Constant Invariant Rule Section */}
      <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-obsidian-card via-obsidian-surface to-[#0A0D15] border border-vedic-gold/30 shadow-2xl space-y-8">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider">
          <Award className="w-4 h-4 text-vedic-amber" /> The Universal Constant Invariant Charter
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12 items-start">
          <div className="space-y-4 lg:col-span-1 border-b lg:border-b-0 lg:border-r border-white/[0.08] pb-6 lg:pb-0 lg:pr-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[#1E2538] to-[#121622] border border-vedic-gold/40 flex items-center justify-center text-vedic-gold font-serif font-bold text-3xl shadow-xl">
              VS
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-vedic-gold uppercase tracking-wider block mb-1">
                Sole Consortium-Wide Constant
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">{dean?.name}</h3>
              <p className="text-xs font-mono text-vedic-amber mt-1">{dean?.title}</p>
              <p className="text-[11px] font-mono text-titanium-muted mt-1 leading-snug">{dean?.credentials}</p>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-2 text-xs sm:text-sm text-titanium-secondary leading-relaxed font-sans">
            <p>
              Across all four institutions — <strong className="text-white">Choithram School, Manik Bagh</strong>,{' '}
              <strong className="text-white">Choithram School, North Campus (Nipania)</strong>,{' '}
              <strong className="text-white">Choithram International</strong>, and{' '}
              <strong className="text-white">Tirathbai Kalachand School</strong> — the <span className="text-vedic-gold font-semibold">ONLY constant dignitary</span> is
              Dean SIC, <strong>Mr. Vishal Sanwatsar</strong>.
            </p>
            <p>
              All other principals, conveners, teacher mentors, student cell heads (I-Cell, E-Cell, Good Earth), and campus enterprise companies are distinct and strictly localized per school. This decentralized framework ensures each campus preserves complete entrepreneurial freedom while adhering to the highest national standards of innovation.
            </p>
            <blockquote className="p-4 rounded-xl bg-obsidian-surface border-l-2 border-vedic-gold text-xs sm:text-sm text-white italic font-serif">
              &ldquo;{dean?.quote}&rdquo;
            </blockquote>
          </div>
        </div>
      </div>

      {/* Supporting Apex Council Members */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-titanium-muted uppercase tracking-wider">
            Apex Council Dignitaries
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">Executive Trustees & Conveners</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {others.map((leader) => (
            <div
              key={leader.id}
              className="p-7 rounded-3xl bg-obsidian-surface border border-white/[0.07] hover:border-white/[0.14] space-y-4 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-obsidian-card text-vedic-gold font-serif font-bold text-lg flex items-center justify-center border border-white/[0.08]">
                  {leader.initials}
                </div>
                <div>
                  <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-wider">
                    {leader.title}
                  </div>
                  <h4 className="text-base font-bold text-white">{leader.name}</h4>
                  <p className="text-[11px] font-mono text-titanium-muted">{leader.credentials}</p>
                </div>
              </div>
              <p className="text-xs text-titanium-secondary leading-relaxed font-sans">{leader.bio}</p>
              {leader.quote && (
                <p className="text-xs text-vedic-light italic font-serif pl-3 border-l border-vedic-gold/40">
                  &ldquo;{leader.quote}&rdquo;
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Campus Autonomous Units Matrix */}
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-cell-i-text uppercase tracking-wider">
            Decentralized Chapter Network
          </div>
          <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Autonomous Campus Units & Independent Ventures
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans">
            Each campus operates an independent incubation chapter with localized faculty coordinators and a dedicated student-run enterprise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campuses.map((campus) => (
            <div
              key={campus.id}
              className="p-7 rounded-3xl bg-obsidian-surface border border-white/[0.07] space-y-4 flex flex-col justify-between hover:border-vedic-gold/30 transition-all"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="font-serif font-bold text-white text-base">{campus.name}</span>
                  <span className="text-[10px] text-titanium-muted">Estd. {campus.established}</span>
                </div>

                <div className="text-xs text-titanium-secondary leading-relaxed font-sans">
                  {campus.tagline}
                </div>

                <div className="p-3.5 rounded-xl bg-obsidian-card text-xs font-mono space-y-1 border border-white/[0.05]">
                  <div className="text-[10px] text-titanium-muted uppercase font-semibold">
                    Autonomous Student Enterprise:
                  </div>
                  <div className="font-bold text-vedic-amber text-sm">
                    {campus.enterprise.companyName}
                  </div>
                  <div className="text-[11px] text-titanium-muted italic font-serif">
                    &ldquo;{campus.enterprise.brandTagline}&rdquo;
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono">
                <span className="text-titanium-muted">
                  Dean: <strong className="text-white">{campus.campusDean}</strong>
                </span>
                <Link
                  href={getCampusUrl(campus.canonicalSlug)}
                  className="text-xs font-semibold text-vedic-gold hover:text-white flex items-center gap-1"
                >
                  View Campus Sub-Portal <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* National Policies Compliance Strip */}
      <div className="p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] space-y-6">
        <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-vedic-gold" /> National Policy Alignment & Institutional Compliance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-titanium-secondary font-sans">
          <div className="p-5 rounded-2xl bg-obsidian-card border border-white/[0.05] space-y-2">
            <h4 className="font-mono font-bold text-white text-xs">MoE Innovation Cell (MIC)</h4>
            <p className="leading-relaxed">Institutional registration, ambassador training, quarterly council filings, and national hackathon participation.</p>
          </div>
          <div className="p-5 rounded-2xl bg-obsidian-card border border-white/[0.05] space-y-2">
            <h4 className="font-mono font-bold text-white text-xs">Atal Innovation Mission (AIM)</h4>
            <p className="leading-relaxed">Atal Tinkering Lab #MP-IND-01 operations, design thinking bootcamps, and 3D rapid prototyping certifications.</p>
          </div>
          <div className="p-5 rounded-2xl bg-obsidian-card border border-white/[0.05] space-y-2">
            <h4 className="font-mono font-bold text-white text-xs">NEP 2020 Integration</h4>
            <p className="leading-relaxed">10 bagless days, vocational skills, scientific temper cultivation, and experiential inquiry-based learning.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
