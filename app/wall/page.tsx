import React from 'react';
import { getProjects, getCampuses, getConsortiumStats } from '../../lib/db/repository';
import InnovationWallFilter from '../../components/InnovationWallFilter';
import { Sparkles, Layers, ShieldCheck, Activity } from 'lucide-react';
import Link from 'next/link';

export const metadata = {
  title: 'Master Innovation Wall — School Innovation Council',
  description:
    'Single-universe project registry cataloging student inventions, hardware patents, and venture initiatives across Choithram Manik Bagh, North Campus, Choithram International, and Tirathbai Kalachand.',
};

export default function MasterInnovationWallPage() {
  const allProjects = getProjects();
  const campuses = getCampuses();
  const stats = getConsortiumStats();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 space-y-12">
      {/* Header */}
      <div className="space-y-4 max-w-4xl">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-surface text-vedic-gold border border-white/[0.08]">
          <Sparkles className="w-3.5 h-3.5 text-vedic-amber" />
          <span>Single-Universe Project Registry</span>
          <span className="text-white/[0.15]">/</span>
          <span className="text-titanium-secondary">Universal Adjudication</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-white">
          Master Innovation Wall
        </h1>

        <p className="text-sm sm:text-base text-titanium-secondary leading-relaxed font-sans max-w-3xl">
          The single ledger of empirical student research, CAD prototypes, patent disclosures, and commercial
          enterprises engineered across the four autonomous campuses of Choithram Educational Society.
          Inspect hardware specifications, bill of materials, and verified impact metrics.
        </p>

        {/* Telemetry Strip */}
        <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-mono text-titanium-muted">
          <span className="px-3 py-1 rounded-lg bg-obsidian-surface text-white border border-white/[0.07]">
            <strong className="text-vedic-gold">{stats.totalProjects}</strong> Registered Innovations
          </span>
          <span className="px-3 py-1 rounded-lg bg-obsidian-surface text-white border border-white/[0.07]">
            <strong className="text-cell-earth">{stats.totalInnovators}+</strong> Student Inventors
          </span>
          <span className="px-3 py-1 rounded-lg bg-obsidian-surface text-white border border-white/[0.07]">
            <strong>4</strong> Autonomous Campuses
          </span>
          <span className="px-3 py-1 rounded-lg bg-obsidian-surface text-titanium-secondary border border-white/[0.07] flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
            Apex Dean: {stats.apexDeanName}
          </span>
        </div>
      </div>

      {/* Interactive Tool-grade Filter & Dual-View Grid/Ledger */}
      <InnovationWallFilter initialProjects={allProjects} />
    </div>
  );
}
