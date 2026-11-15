'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, Sparkles, Activity, Lock, ArrowLeft } from 'lucide-react';
import { PortalActor } from '../../lib/types/portal';
import { CAMPUS_BRIEFS, CanonicalCampusSlug } from '../../lib/slugs';

interface PortalHeaderProps {
  actor: PortalActor;
  onResetStore?: () => void;
  isResetting?: boolean;
}

export default function PortalHeader({ actor, onResetStore, isResetting }: PortalHeaderProps) {
  const campusLabel =
    actor.campusId && actor.campusId !== 'all'
      ? CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.displayName || actor.campusId
      : 'All Campuses (Consortium Clearance)';

  const roleColor =
    actor.role === 'Apex Admin'
      ? 'text-vedic-gold border-vedic-gold/40 bg-vedic-gold/10'
      : actor.role === 'Campus Coordinator'
      ? 'text-cell-i-text border-cell-i/40 bg-cell-i/10'
      : 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10';

  return (
    <div className="space-y-4">
      {/* Top Telemetry Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2 rounded-xl bg-obsidian-surface border border-white/[0.06] text-[11px] font-mono text-titanium-muted">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-vedic-gold">
            <span className="w-2 h-2 rounded-full bg-vedic-gold animate-pulse"></span>
            PORTAL CONTEXT: {actor.role.toUpperCase()}
          </span>
          <span className="text-white/[0.1]">/</span>
          <span className="text-titanium-secondary">
            SCOPE: {actor.role === 'Apex Admin' ? 'CONSORTIUM-WIDE' : campusLabel.toUpperCase()}
          </span>
          {actor.cell && (
            <>
              <span className="text-white/[0.1]">/</span>
              <span className="text-vedic-amber">CELL: {actor.cell.toUpperCase()}</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-vedic-amber">
            <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
            PRESIDING DEAN: MR. VISHAL SANWATSAR
          </span>
          <span className="text-white/[0.1]">/</span>
          <Link
            href="/"
            className="text-titanium-secondary hover:text-white flex items-center gap-1 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Public Platform
          </Link>
        </div>
      </div>

      {/* Main Portal Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-obsidian-surface text-vedic-gold border border-white/[0.08]">
            <Sparkles className="w-3.5 h-3.5 text-vedic-amber" />
            <span>Decentralized Contributor Portal</span>
            <span className="text-white/[0.15]">/</span>
            <span className="text-titanium-secondary">SIC Consortium Workspace</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-white">
            Contributor & Governance Portal
          </h1>

          <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-3xl leading-relaxed">
            Multi-role governance console for drafting, validating, and ratifying student innovations,
            autonomous campus enterprise metrics, and photographic archives across Choithram Educational Society.
          </p>
        </div>

        {/* Current Active Persona Badge */}
        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
          <div className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${roleColor} flex items-center gap-2`}>
            {actor.role === 'Apex Admin' ? (
              <ShieldCheck className="w-4 h-4 text-vedic-amber" />
            ) : actor.role === 'Campus Coordinator' ? (
              <Activity className="w-4 h-4 text-cell-i-text" />
            ) : (
              <Sparkles className="w-4 h-4 text-emerald-400" />
            )}
            <span>{actor.name}</span>
          </div>
          <div className="text-[11px] font-mono text-titanium-muted">
            {actor.role} · {campusLabel}
          </div>
          {onResetStore && (
            <button
              onClick={onResetStore}
              disabled={isResetting}
              className="mt-1 text-[10px] font-mono text-titanium-muted hover:text-rose-400 transition-colors underline"
              title="Reset contributor submissions to clean initial state"
            >
              {isResetting ? 'Resetting store...' : 'Reset Portal State'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
