'use client';

import React from 'react';
import {
  Sparkles,
  Layers,
  CheckCircle2,
  Clock,
  Briefcase,
  Camera,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  Cpu,
  Leaf,
  Activity,
} from 'lucide-react';
import { PortalActor, PortalProject, PortalGalleryMoment, AuditLogEntry } from '../../lib/types/portal';
import { CAMPUS_BRIEFS, CanonicalCampusSlug } from '../../lib/slugs';

interface PortalOverviewTabProps {
  actor: PortalActor;
  projects: PortalProject[];
  galleryMoments: PortalGalleryMoment[];
  auditLogs: AuditLogEntry[];
  totalSeedCount: number;
  onNavigateTab: (tabId: string) => void;
}

export default function PortalOverviewTab({
  actor,
  projects,
  galleryMoments,
  auditLogs,
  totalSeedCount,
  onNavigateTab,
}: PortalOverviewTabProps) {
  // Scoped metrics
  const scopedProjects =
    actor.role === 'Apex Admin' || !actor.campusId || actor.campusId === 'all'
      ? projects
      : projects.filter((p) => p.campusId === actor.campusId);

  const pendingProjects = scopedProjects.filter((p) => p.status === 'Pending Review');
  const approvedProjects = scopedProjects.filter((p) => p.status === 'Approved');
  const draftProjects = scopedProjects.filter((p) => p.status === 'Draft');
  const rejectedProjects = scopedProjects.filter((p) => p.status === 'Rejected');

  const pendingGallery = galleryMoments.filter(
    (m) =>
      m.status === 'Pending Review' &&
      (actor.role === 'Apex Admin' || !actor.campusId || m.campusSlug === actor.campusId)
  );

  const totalRegisteredInventions = totalSeedCount + approvedProjects.length;

  return (
    <div className="space-y-10">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-titanium-muted">
            <span>Consortium Wall Projects</span>
            <Sparkles className="w-4 h-4 text-vedic-gold" />
          </div>
          <div className="text-3xl font-serif font-bold text-white">
            {totalRegisteredInventions}
          </div>
          <div className="text-[11px] font-mono text-titanium-muted flex items-center gap-1.5">
            <span className="text-vedic-gold">{totalSeedCount} Seed</span>
            <span>+</span>
            <span className="text-emerald-400">{approvedProjects.length} Portal Ratified</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-titanium-muted">
            <span>Pending Review Queue</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-3xl font-serif font-bold text-amber-400">
            {pendingProjects.length + pendingGallery.length}
          </div>
          <div className="text-[11px] font-mono text-titanium-muted">
            {pendingProjects.length} project drafts · {pendingGallery.length} moments
          </div>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-titanium-muted">
            <span>Autonomous Enterprises</span>
            <Briefcase className="w-4 h-4 text-vedic-amber" />
          </div>
          <div className="text-3xl font-serif font-bold text-white">4</div>
          <div className="text-[11px] font-mono text-titanium-muted">
            100% Student-governed campus firms
          </div>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-titanium-muted">
            <span>Universal Dean Ratification</span>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-base font-serif font-bold text-white pt-2">
            Mr. Vishal Sanwatsar
          </div>
          <div className="text-[11px] font-mono text-emerald-400">
            Dean SIC · Universal Constant
          </div>
        </div>
      </div>

      {/* Fast Action Tiles */}
      <div className="space-y-4">
        <div className="text-xs font-mono uppercase tracking-widest text-titanium-muted font-semibold">
          Consortium Governance Workspaces
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Action 1 */}
          <button
            type="button"
            onClick={() => onNavigateTab('new-project')}
            className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-vedic-gold/40 text-left transition-all group flex flex-col justify-between space-y-4 hover:bg-obsidian-raised"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-vedic-gold/10 border border-vedic-gold/30 flex items-center justify-center text-vedic-gold group-hover:scale-110 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-white group-hover:text-vedic-light">
                Submit Innovation
              </h3>
              <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                Step-by-step engineering wizard with Bill of Materials (BOM), CAD prototype specs, and SDG alignment.
              </p>
            </div>
            <div className="text-xs font-mono text-vedic-gold flex items-center gap-1 pt-2">
              <span>Launch Wizard</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Action 2 */}
          <button
            type="button"
            onClick={() => onNavigateTab('review-queue')}
            className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-amber-400/40 text-left transition-all group flex flex-col justify-between space-y-4 hover:bg-obsidian-raised"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-white group-hover:text-amber-300">
                Audit & Review Queue
              </h3>
              <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                Inspect pending student submissions, review BOM schematics, and ratify with the Dean Audit Seal.
              </p>
            </div>
            <div className="text-xs font-mono text-amber-400 flex items-center gap-1 pt-2">
              <span>Inspect Queue ({pendingProjects.length})</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Action 3 */}
          <button
            type="button"
            onClick={() => onNavigateTab('enterprise')}
            className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-cell-i/40 text-left transition-all group flex flex-col justify-between space-y-4 hover:bg-obsidian-raised"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-cell-i/10 border border-cell-i/30 flex items-center justify-center text-cell-i-text group-hover:scale-110 transition-transform">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-white group-hover:text-cell-i-text">
                Enterprise Manager
              </h3>
              <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                Update school ventures (Coder.itself, etc.), catalog commercial products, and edit executive boards.
              </p>
            </div>
            <div className="text-xs font-mono text-cell-i-text flex items-center gap-1 pt-2">
              <span>Manage Ventures</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>

          {/* Action 4 */}
          <button
            type="button"
            onClick={() => onNavigateTab('gallery')}
            className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-emerald-400/40 text-left transition-all group flex flex-col justify-between space-y-4 hover:bg-obsidian-raised"
          >
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Camera className="w-5 h-5" />
              </div>
              <h3 className="text-base font-serif font-bold text-white group-hover:text-emerald-300">
                Moment Publisher
              </h3>
              <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                Publish high-resolution prototyping moments directly into the campus Living Visual Lightbox archive.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 flex items-center gap-1 pt-2">
              <span>Publish Moments</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
        </div>
      </div>

      {/* Submission Status Breakdown & Audit Telemetry */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Status Breakdown Box */}
        <div className="p-6 rounded-2xl bg-obsidian-surface border border-white/[0.07] space-y-5">
          <div className="space-y-1">
            <h3 className="text-base font-serif font-bold text-white">
              Submission Lifecycle Status
            </h3>
            <p className="text-xs text-titanium-muted font-mono">
              Filtered for: {actor.role === 'Apex Admin' ? 'Consortium-Wide' : actor.campusId}
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-obsidian-card border border-white/[0.05]">
              <span className="flex items-center gap-2 text-titanium-secondary">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Approved & Live
              </span>
              <strong className="text-emerald-400 font-bold">{approvedProjects.length}</strong>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-obsidian-card border border-white/[0.05]">
              <span className="flex items-center gap-2 text-titanium-secondary">
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                Pending Review
              </span>
              <strong className="text-amber-400 font-bold">{pendingProjects.length}</strong>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-obsidian-card border border-white/[0.05]">
              <span className="flex items-center gap-2 text-titanium-secondary">
                <span className="w-2 h-2 rounded-full bg-titanium-muted"></span>
                Drafts in Workspace
              </span>
              <strong className="text-white font-bold">{draftProjects.length}</strong>
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-obsidian-card border border-white/[0.05]">
              <span className="flex items-center gap-2 text-titanium-secondary">
                <span className="w-2 h-2 rounded-full bg-rose-400"></span>
                Revisions / Rejected
              </span>
              <strong className="text-rose-400 font-bold">{rejectedProjects.length}</strong>
            </div>
          </div>
        </div>

        {/* Live Audit Stream */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-obsidian-surface border border-white/[0.07] space-y-5">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="text-base font-serif font-bold text-white">
                Recent Consortium Audit Log
              </h3>
              <p className="text-xs text-titanium-muted font-mono">
                Immutable chronological event registry
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateTab('audit-log')}
              className="text-xs font-mono text-vedic-gold hover:underline"
            >
              View Full Ledger →
            </button>
          </div>

          <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
            {auditLogs.slice(0, 5).map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-obsidian-card/70 border border-white/[0.05] text-xs font-mono space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded bg-white/[0.06] text-[10px] text-vedic-gold font-bold">
                    {log.action}
                  </span>
                  <span className="text-[10px] text-titanium-muted">
                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="text-titanium-primary font-sans text-xs">
                  {log.summary}
                </div>
                <div className="text-[10px] text-titanium-muted flex items-center justify-between pt-1 border-t border-white/[0.04]">
                  <span>Author: {log.authorName} ({log.authorRole})</span>
                  {log.deanSignature && (
                    <span className="text-vedic-gold font-mono text-[9px]">
                      Seal: {log.deanSignature}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
