import React from 'react';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
  resolveCampusSlug,
  getAllCampusSlugs,
  CAMPUS_BRIEFS,
  getCampusUrl,
  CanonicalCampusSlug,
  CAMPUS_OFFICIAL_LOGOS,
} from '../../../lib/slugs';
import {
  getCampusBySlug,
  getProjects,
  getUniversalDean,
} from '../../../lib/db/repository';
import { getCampusGallery } from '../../../lib/campusGalleries';
import CampusHero from '../../../components/CampusHero';
import Card3DTilt from '../../../components/Card3DTilt';
import MatrixRainCard from '../../../components/MatrixRainCard';
import CinemaPhotoLightbox from '../../../components/CinemaPhotoLightbox';
import InnovationWallFilter from '../../../components/InnovationWallFilter';
import Footer from '../../../components/Footer';
import {
  ShieldCheck,
  Briefcase,
  Users,
  Award,
  Zap,
  MapPin,
  Mail,
  Phone,
  Cpu,
  TrendingUp,
  Leaf,
  Sparkles,
  ArrowRight,
  Layers,
} from 'lucide-react';

interface CampusPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return getAllCampusSlugs().map((slug) => ({
    slug,
  }));
}

export function generateMetadata({ params }: CampusPageProps) {
  const canonical = resolveCampusSlug(params.slug);
  if (!canonical) {
    return { title: 'Campus Not Found — SIC' };
  }
  const brief = CAMPUS_BRIEFS[canonical];
  return {
    title: `${brief.displayName} — School Innovation Council`,
    description: `Official autonomous portal of ${brief.displayName} under the School Innovation Council, Choithram Educational Society. Dean SIC: Mr. Vishal Sanwatsar.`,
  };
}

export default function CampusSubPortalPage({ params }: CampusPageProps) {
  const campus = getCampusBySlug(params.slug);

  if (!campus) {
    notFound();
  }

  // Resilient lazy-slug canonicalization: redirect any alias/shorthand/case-variant to canonical URL
  if (params.slug !== campus.canonicalSlug) {
    redirect(`/campus/${campus.canonicalSlug}`);
  }

  const universalDean = getUniversalDean();
  const campusProjects = getProjects({ campusId: campus.canonicalSlug });
  const galleryPhotos = getCampusGallery(campus.canonicalSlug as CanonicalCampusSlug);

  // Campus-specific editorial mottos
  const campusDetails: Record<string, { motto: string }> = {
    'manik-bagh': {
      motto: 'विद्या ददाति विनयम् · ज्ञानं परमं बलम्',
    },
    'north-campus': {
      motto: 'उद्यमेन हि सिध्यन्ति कार्याणि न मनोरथैः',
    },
    'international': {
      motto: 'Inquiring Minds · Principled Action · Global Impact',
    },
    'tirathbai-kalachand': {
      motto: 'आचार: प्रथमो धर्म: · कर्मण्येवाधिकारस्ते मा फलेषु कदाचन',
    },
  };

  const activeMeta = campusDetails[campus.canonicalSlug] || {
    motto: 'Cultivating Scientific Temper & Autonomous Enterprise',
  };

  const officialLogo =
    CAMPUS_OFFICIAL_LOGOS[campus.canonicalSlug as CanonicalCampusSlug] ||
    '/assets/choithram-logo.png';

  return (
    <div className="relative min-h-screen text-[#F1F3F7]">
      {/* ══════════════════════════════════════════════════
          1. FIRST SCREEN: MONUMENTAL NAME OF THE SCHOOL (HERO)
          Clean, Fixed Screen with Official Logo, Kinetic Glint, Motto, and Scroll Prompt (Pins Removed)
          ══════════════════════════════════════════════════ */}
      <CampusHero
        name={campus.name}
        shortName={campus.shortName}
        motto={activeMeta.motto}
        logoSrc={officialLogo}
        deanName={universalDean.name}
      />

      {/* ══════════════════════════════════════════════════
          2. SECOND SCREEN: OPERATIONAL WINGS (I-CELL & E-CELL)
             FOLLOWED DIRECTLY BY THE SCHOOL COMPANY
          ══════════════════════════════════════════════════ */}
      <section
        id="cells-enterprise"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16"
      >
        {/* Section Header: Cells */}
        <div className="space-y-2 border-b border-white/[0.06] pb-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Operational Wings
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            The Innovation & Entrepreneurship Cells
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-2xl leading-relaxed">
            The autonomous student-led crucibles executing hands-on hardware engineering, venture incubation, and ecological research at {campus.shortName}.
          </p>
        </div>

        {/* 2A: The Cards for I-Cell, E-Cell (and Good Earth) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campus.cells.map((cell) => {
            const isICell = cell.cellType === 'I-Cell';
            const isECell = cell.cellType === 'E-Cell';

            const accentBadge = isICell
              ? 'bg-cell-i/10 text-cell-i-text border-cell-i/30'
              : isECell
              ? 'bg-vedic-gold/10 text-vedic-gold border-vedic-gold/30'
              : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';

            const iconElement = isICell ? (
              <Cpu className="w-5 h-5 text-cell-i-text" />
            ) : isECell ? (
              <TrendingUp className="w-5 h-5 text-vedic-amber" />
            ) : (
              <Leaf className="w-5 h-5 text-emerald-400" />
            );

            return (
              <MatrixRainCard key={cell.cellType} cellType={cell.cellType} maxTilt={6}>
                <div className="space-y-5">
                  {/* Top Row: Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold border uppercase tracking-wider ${accentBadge}`}>
                      {cell.cellType} · {cell.title}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-obsidian-surface border border-white/[0.07] flex items-center justify-center">
                      {iconElement}
                    </div>
                  </div>

                  {/* Cell Title & Subtitle */}
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-serif font-bold text-white leading-snug">
                      {cell.subtitle}
                    </h3>
                    <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                      {cell.description}
                    </p>
                  </div>

                  {/* Student Head Credential */}
                  <div className="p-3.5 rounded-xl bg-obsidian-surface/80 border border-white/[0.06] flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-obsidian-raised border border-white/[0.08] text-white flex items-center justify-center text-xs font-mono font-bold shrink-0">
                      Lead
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-mono uppercase text-titanium-muted">
                        Student Cell Head
                      </div>
                      <div className="text-xs font-bold text-white">
                        {cell.studentHeadName}
                      </div>
                    </div>
                  </div>

                  {/* Key Initiatives */}
                  <div className="space-y-2 pt-2 border-t border-white/[0.05]">
                    <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
                      Core Initiatives:
                    </div>
                    <ul className="space-y-1.5 text-xs text-titanium-secondary font-sans">
                      {cell.keyActivities.slice(0, 3).map((act, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-vedic-gold font-mono text-[11px] leading-tight">•</span>
                          <span className="leading-snug">
                            <strong className="text-white font-mono text-[11px]">{act.title}:</strong>{' '}
                            {act.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MatrixRainCard>
            );
          })}
        </div>

        {/* 2B: Below the Cells: The School Company */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-obsidian-card via-obsidian-surface to-[#0A0D15] border border-vedic-gold/30 shadow-[0_20px_50px_rgba(0,0,0,0.85)] space-y-10">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-vedic-gold/10 text-vedic-gold border border-vedic-gold/30">
                <Briefcase className="w-3.5 h-3.5 text-vedic-amber" />
                <span>The School Company · Autonomous Student-Run Campus Venture</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
                {campus.enterprise.companyName}
              </h2>
              <p className="text-sm sm:text-base text-vedic-amber font-serif italic">
                &ldquo;{campus.enterprise.brandTagline}&rdquo;
              </p>
            </div>

            <div className="text-xs font-mono text-titanium-muted space-y-1.5 md:text-right">
              <div>Founded: <strong className="text-white">{campus.enterprise.foundingYear}</strong></div>
              <div>Incubation Status: <strong className="text-emerald-400">{campus.enterprise.status}</strong></div>
              <div>Audited Stage: <strong className="text-white">{campus.enterprise.metrics.incubationStage}</strong></div>
            </div>
          </div>

          {/* Philosophy & Purpose */}
          <div className="space-y-2 max-w-4xl">
            <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-wider">
              Enterprise Philosophy & Commercial Mission
            </div>
            <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed font-sans">
              {campus.enterprise.philosophy}
            </p>
          </div>

          {/* Staged Commercial Product Lineup */}
          <div className="space-y-5">
            <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider flex items-center justify-between">
              <span>Audited Commercial & Prototype Lineup</span>
              <span className="text-titanium-muted">{campus.enterprise.products.length} registered products</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {campus.enterprise.products.map((prod) => (
                <div
                  key={prod.id}
                  className="p-6 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-vedic-gold/40 shadow-lg space-y-4 flex flex-col justify-between transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-titanium-muted">{prod.category}</span>
                      {prod.badge && (
                        <span className="px-2 py-0.5 rounded bg-vedic-gold/10 text-vedic-gold font-bold text-[10px] border border-vedic-gold/25">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-serif font-bold text-white">{prod.name}</h4>
                    <p className="text-xs text-titanium-secondary leading-relaxed font-sans">
                      {prod.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.05] space-y-1.5 font-mono text-xs">
                    <div className="font-bold text-vedic-amber text-sm">
                      {prod.priceOrStage}
                    </div>
                    <div className="text-[11px] text-titanium-muted">
                      Impact: {prod.impactMetric}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Executive Team & Audited Metrics */}
          <div className="pt-8 border-t border-white/[0.08] grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="space-y-4">
              <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-vedic-gold" />
                <span>Student Executive Team</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {campus.enterprise.executiveTeam.map((exec, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-xl bg-obsidian-surface border border-white/[0.06] text-xs font-mono space-y-1"
                  >
                    <div className="font-bold text-white">{exec.name}</div>
                    <div className="text-[11px] text-vedic-gold">{exec.role}</div>
                    <div className="text-[10px] text-titanium-muted">{exec.grade}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-vedic-amber" />
                <span>Audited Venture Metrics</span>
              </div>
              <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.06] space-y-3 font-mono text-xs">
                {campus.enterprise.metrics.unitsOrOrders && (
                  <div className="flex justify-between items-center">
                    <span className="text-titanium-muted">Delivered Units / Production:</span>
                    <strong className="text-white">{campus.enterprise.metrics.unitsOrOrders}</strong>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-titanium-muted">Community Reach:</span>
                  <strong className="text-white">{campus.enterprise.metrics.beneficiariesOrReach}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-titanium-muted">Circularity / Sustainability Score:</span>
                  <strong className="text-emerald-400">{campus.enterprise.metrics.sustainabilityScore}</strong>
                </div>
                <div className="pt-2 text-[11px] text-titanium-muted border-t border-white/[0.04]">
                  Oversight: Audited by Dean SIC Mr. Vishal Sanwatsar
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          3. THIRD SCREEN: THE DEDICATED CAMPUS GALLERY
          Living Photographic Archive with Interactive Cinema Lightbox
          ══════════════════════════════════════════════════ */}
      <section
        id="gallery"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
      >
        <div className="space-y-2 border-b border-white/[0.06] pb-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Visual Archive
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Campus Moments & Prototyping Gallery
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-2xl leading-relaxed">
            Curated photographic moments documenting hands-on student engineering, research clinics, and field immersions at {campus.shortName}. Click any moment to enter Cinema Mode.
          </p>
        </div>

        {/* Interactive Cinema Lightbox Modal Component */}
        <CinemaPhotoLightbox photos={galleryPhotos} />
      </section>

      {/* ══════════════════════════════════════════════════
          4. FOURTH SCREEN: THE INNOVATION WALL OF SCHOOL
          Student Inventions Originating from This Specific Campus
          ══════════════════════════════════════════════════ */}
      <section
        id="wall"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
      >
        <div className="space-y-2 border-b border-white/[0.06] pb-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Campus Ledger
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            The Innovation Wall of {campus.shortName}
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-2xl leading-relaxed">
            Authenticated hardware prototypes, biotechnological models, and software systems engineered by students at {campus.name}.
          </p>
        </div>

        <InnovationWallFilter
          initialProjects={campusProjects}
          defaultCampus={campus.canonicalSlug}
          hideCampusFilter={true}
        />
      </section>

      {/* ══════════════════════════════════════════════════
          5. FIFTH SCREEN: THE COUNCIL DIGNITARIES
          Universal Constant Dean + Autonomous Campus Dignitaries
          ══════════════════════════════════════════════════ */}
      <section
        id="council"
        className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12"
      >
        <div className="space-y-2 border-b border-white/[0.06] pb-8">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Council & Governance
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Council Dignitaries
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-2xl leading-relaxed">
            The presiding consortium leadership and localized campus faculty coordinators steering student innovation at {campus.shortName}.
          </p>
        </div>

        {/* 5A: Universal Constant Dignitary Card (Prominently Highlighted) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-card border border-vedic-gold/50 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-vedic-gold text-black flex items-center justify-center font-serif font-bold text-xl shadow-lg shrink-0">
                VS
              </div>
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-vedic-gold/15 text-vedic-gold border border-vedic-gold/30">
                  <ShieldCheck className="w-3 h-3 text-vedic-amber" />
                  <span>Universal Constant Dignitary</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  {universalDean.name}
                </h3>
                <p className="text-xs text-vedic-amber font-mono">
                  {universalDean.title} · {universalDean.roleCategory}
                </p>
              </div>
            </div>

            <div className="text-xs font-mono text-titanium-muted sm:text-right max-w-xs">
              Presiding constant dignitary uniting all four autonomous Choithram institutions.
            </div>
          </div>
        </div>

        {/* 5B: Autonomous Campus Leadership Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {campus.leadership
            .filter((m) => !m.isDeanConstant)
            .map((member, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-obsidian-card/80 border border-white/[0.08] hover:border-white/[0.16] shadow-lg space-y-4 flex flex-col justify-between transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-obsidian-surface border border-white/[0.08] text-white flex items-center justify-center font-serif font-bold text-sm shrink-0">
                    {member.initials}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{member.name}</h4>
                    <p className="text-[11px] font-mono text-vedic-gold">{member.role}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/[0.05] space-y-1 font-mono text-[11px]">
                  <p className="text-titanium-muted">{member.designation}</p>
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="text-cell-i-text hover:underline block truncate pt-0.5"
                    >
                      {member.email}
                    </a>
                  )}
                </div>
              </div>
            ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          6. INSTITUTIONAL FOOTER
          ══════════════════════════════════════════════════ */}
      <Footer />
    </div>
  );
}
