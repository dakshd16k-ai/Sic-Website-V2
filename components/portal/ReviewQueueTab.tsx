'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Clock,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ShieldCheck,
  Lock,
  Unlock,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Sparkles,
  Camera,
  MessageSquare,
  FileText,
  Building2,
  GitCompare,
  History,
  Edit3,
  Filter,
} from 'lucide-react';
import {
  PortalActor,
  PortalProject,
  PortalGalleryMoment,
  SubmissionStatus,
  ProjectRevisionSnapshot,
} from '../../lib/types/portal';
import { CAMPUS_BRIEFS, CANONICAL_CAMPUS_SLUGS, CanonicalCampusSlug } from '../../lib/slugs';
import {
  reviewProjectAction,
  toggleProjectLockAction,
  reviewGalleryAction,
} from '../../app/portal/actions';

interface ReviewQueueTabProps {
  actor: PortalActor;
  projects: PortalProject[];
  galleryMoments: PortalGalleryMoment[];
  onProjectUpdated: (project: PortalProject) => void;
  onGalleryUpdated: (moment: PortalGalleryMoment) => void;
  onEditProject?: (project: PortalProject) => void;
}

export default function ReviewQueueTab({
  actor,
  projects,
  galleryMoments,
  onProjectUpdated,
  onGalleryUpdated,
  onEditProject,
}: ReviewQueueTabProps) {
  const [activeType, setActiveType] = useState<'projects' | 'gallery'>('projects');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [campusFilter, setCampusFilter] = useState<string>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [diffExpandedId, setDiffExpandedId] = useState<string | null>(null);

  // Dean Seal Modal
  const [sealModalTarget, setSealModalTarget] = useState<PortalProject | null>(null);
  const [sealRemarks, setSealRemarks] = useState(
    'Empirically audited and ratified by Universal Dean SIC for Consortium Master Wall.'
  );

  // Revision / Reject Modal
  const [actionModalTarget, setActionModalTarget] = useState<{
    type: 'project' | 'gallery';
    id: string;
    action: 'REJECT' | 'REQUEST_REVISIONS';
    title: string;
  } | null>(null);
  const [actionNotes, setActionNotes] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Filter projects by role campus boundaries
  const filteredProjects = projects.filter((p) => {
    const matchesStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchesCampus =
      campusFilter === 'all'
        ? true
        : campusFilter === 'my-campus'
        ? p.campusId === actor.campusId
        : p.campusId === campusFilter;
    return matchesStatus && matchesCampus;
  });

  const filteredGallery = galleryMoments.filter((m) => {
    const matchesStatus = statusFilter === 'all' || m.status === statusFilter;
    const matchesCampus =
      campusFilter === 'all'
        ? true
        : campusFilter === 'my-campus'
        ? m.campusSlug === actor.campusId
        : m.campusSlug === campusFilter;
    return matchesStatus && matchesCampus;
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const toggleDiffExpand = (id: string) => {
    setDiffExpandedId(diffExpandedId === id ? null : id);
  };

  // Actions
  const handleDeanApprove = async () => {
    if (!sealModalTarget) return;
    setIsProcessing(true);
    setActionError(null);

    const res = await reviewProjectAction(
      sealModalTarget.id,
      'APPROVE',
      actor,
      'Dean SIC consortium ratification.',
      sealRemarks
    );
    setIsProcessing(false);

    if (res.success) {
      onProjectUpdated(res.project);
      setSealModalTarget(null);
    } else {
      setActionError(res.error);
    }
  };

  const handleCoordinatorEndorse = async (project: PortalProject) => {
    setIsProcessing(true);
    setActionError(null);

    const res = await reviewProjectAction(
      project.id,
      'APPROVE',
      actor,
      `Endorsed by Campus Coordinator ${actor.name}.`
    );
    setIsProcessing(false);

    if (res.success) {
      onProjectUpdated(res.project);
    } else {
      setActionError(res.error);
    }
  };

  const handleToggleLock = async (project: PortalProject) => {
    setIsProcessing(true);
    const res = await toggleProjectLockAction(project.id, actor);
    setIsProcessing(false);

    if (res.success) {
      onProjectUpdated({ ...project, isLocked: res.isLocked });
    } else {
      setActionError(res.error);
    }
  };

  const handleExecuteModalAction = async () => {
    if (!actionModalTarget) return;
    setIsProcessing(true);
    setActionError(null);

    if (actionModalTarget.type === 'project') {
      const res = await reviewProjectAction(
        actionModalTarget.id,
        actionModalTarget.action,
        actor,
        actionNotes
      );
      if (res.success) {
        onProjectUpdated(res.project);
        setActionModalTarget(null);
        setActionNotes('');
      } else {
        setActionError(res.error);
      }
    } else {
      const res = await reviewGalleryAction(
        actionModalTarget.id,
        actionModalTarget.action === 'REJECT' ? 'REJECT' : 'APPROVE',
        actor,
        actionNotes
      );
      if (res.success) {
        onGalleryUpdated(res.moment);
        setActionModalTarget(null);
        setActionNotes('');
      } else {
        setActionError(res.error);
      }
    }
    setIsProcessing(false);
  };

  const handleGalleryApprove = async (moment: PortalGalleryMoment) => {
    setIsProcessing(true);
    const res = await reviewGalleryAction(moment.id, 'APPROVE', actor);
    setIsProcessing(false);
    if (res.success) {
      onGalleryUpdated(res.moment);
    } else {
      setActionError(res.error);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Queue Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-obsidian-surface border border-white/[0.08]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-vedic-gold">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Consortium Quality Control & Ratification</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">Review & Audit Queue</h2>
          <p className="text-xs text-titanium-muted font-mono">
            Active Clearance: <strong className="text-white">{actor.role}</strong>{' '}
            {actor.role === 'Apex Admin'
              ? '(Consortium-wide)'
              : `(${CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.displayName})`}
          </p>
        </div>

        {/* View & Filter Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="p-1 rounded-xl bg-obsidian-card border border-white/[0.08] flex items-center gap-1 text-xs font-mono">
            <button
              type="button"
              onClick={() => setActiveType('projects')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeType === 'projects'
                  ? 'bg-vedic-gold text-black font-bold'
                  : 'text-titanium-secondary hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Projects ({projects.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveType('gallery')}
              className={`px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
                activeType === 'gallery'
                  ? 'bg-vedic-gold text-black font-bold'
                  : 'text-titanium-secondary hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Gallery Moments ({galleryMoments.length})</span>
            </button>
          </div>

          {/* Campus Filter */}
          <select
            value={campusFilter}
            onChange={(e) => setCampusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          >
            <option value="all">All Campuses</option>
            {actor.campusId && actor.campusId !== 'all' && (
              <option value="my-campus">My Campus ({CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.shortCode})</option>
            )}
            {CANONICAL_CAMPUS_SLUGS.map((slug) => (
              <option key={slug} value={slug}>
                {CAMPUS_BRIEFS[slug]?.shortCode} · {CAMPUS_BRIEFS[slug]?.displayName}
              </option>
            ))}
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          >
            <option value="all">All Statuses</option>
            <option value="Pending Review">Pending Review Only</option>
            <option value="Approved">Approved Only</option>
            <option value="Draft">Drafts Only</option>
            <option value="Rejected">Rejected Only</option>
          </select>
        </div>
      </div>

      {actionError && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{actionError}</span>
        </div>
      )}

      {/* Projects List */}
      {activeType === 'projects' && (
        <div className="space-y-4">
          {filteredProjects.length === 0 ? (
            <div className="p-12 rounded-3xl bg-obsidian-surface border border-white/[0.06] text-center space-y-2">
              <Clock className="w-8 h-8 text-titanium-muted mx-auto" />
              <h3 className="text-base font-serif font-bold text-white">No submissions found</h3>
              <p className="text-xs text-titanium-secondary font-mono">
                No innovation project submissions match the selected status or campus filter.
              </p>
            </div>
          ) : (
            filteredProjects.map((project) => {
              const isExpanded = expandedId === project.id;
              const isDiffExpanded = diffExpandedId === project.id;
              const isCampusAllowed =
                actor.role === 'Apex Admin' || project.campusId === actor.campusId;
              const canAct = actor.role !== 'Student Cell Lead' && isCampusAllowed && !project.isLocked;

              const statusColor =
                project.status === 'Approved'
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : project.status === 'Pending Review'
                  ? 'bg-amber-400/10 text-amber-400 border-amber-400/30 animate-pulse'
                  : project.status === 'Rejected'
                  ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                  : 'bg-white/[0.06] text-titanium-muted border-white/[0.08]';

              const priorRevision = project.revisions && project.revisions.length > 0 ? project.revisions[0] : null;

              return (
                <div
                  key={project.id}
                  className="p-6 rounded-2xl bg-obsidian-surface border border-white/[0.08] hover:border-white/[0.16] transition-all space-y-4 shadow-lg"
                >
                  {/* Top Row: Badges & Locking */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border ${statusColor}`}>
                        {project.status.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-obsidian-card border border-white/[0.06] text-titanium-muted">
                        {CAMPUS_BRIEFS[project.campusId]?.displayName}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-obsidian-card border border-white/[0.06] text-vedic-gold">
                        {project.cell} · {project.stage}
                      </span>
                      {project.revisions && project.revisions.length > 0 && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cell-i/10 text-cell-i-text border border-cell-i/30 flex items-center gap-1">
                          <History className="w-3 h-3" />
                          <span>Rev #{project.revisions.length}</span>
                        </span>
                      )}
                      {project.isLocked && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center gap-1">
                          <Lock className="w-3 h-3" />
                          <span>LOCKED BY DEAN</span>
                        </span>
                      )}
                    </div>

                    <div className="text-[11px] font-mono text-titanium-muted flex items-center gap-2">
                      <span>Submitted: {new Date(project.submittedAt).toLocaleDateString()}</span>
                      {actor.role === 'Apex Admin' && (
                        <button
                          type="button"
                          onClick={() => handleToggleLock(project)}
                          className="p-1 rounded hover:bg-obsidian-card text-titanium-muted hover:text-white transition-colors"
                          title={project.isLocked ? 'Unlock submission' : 'Lock submission'}
                        >
                          {project.isLocked ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4" />}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Title & Summary */}
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-serif font-bold text-white">{project.title}</h3>
                    <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                      {project.summary}
                    </p>
                  </div>

                  {/* Submitter & Dean Seal Info */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-titanium-muted pt-2 border-t border-white/[0.05]">
                    <div>
                      Author: <strong className="text-white">{project.submittedBy.name}</strong> (
                      {project.submittedBy.role})
                    </div>
                    {project.deanSeal ? (
                      <div className="text-vedic-gold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-vedic-amber" />
                        <span>Dean Ratification Seal: {project.deanSeal.auditSignature}</span>
                      </div>
                    ) : (
                      <div className="text-amber-400/80 text-[11px] font-mono">
                        {project.status === 'Approved' ? 'Coordinator Ratified · Awaiting Apex Dean Seal' : 'Pending Review'}
                      </div>
                    )}
                  </div>

                  {/* Review Notes Banner */}
                  {project.reviewNotes && (
                    <div className="p-3 rounded-xl bg-obsidian-card border border-white/[0.06] text-xs font-mono text-titanium-secondary flex items-start gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-vedic-gold shrink-0 mt-0.5" />
                      <span>{project.reviewNotes}</span>
                    </div>
                  )}

                  {/* REVISION DIFF DRAWER */}
                  {isDiffExpanded && (
                    <div className="p-5 rounded-2xl bg-[#090B0E] border border-vedic-gold/40 shadow-inner space-y-5 animate-in fade-in duration-200">
                      <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                        <div className="flex items-center gap-2">
                          <GitCompare className="w-4 h-4 text-vedic-gold" />
                          <h4 className="text-xs font-mono font-bold text-vedic-gold uppercase tracking-wider">
                            Specification Revision Diff & Change Tracker
                          </h4>
                        </div>
                        {priorRevision && (
                          <span className="text-[10px] font-mono text-titanium-muted">
                            Comparing against Rev #{project.revisions?.length} ({new Date(priorRevision.timestamp).toLocaleString()})
                          </span>
                        )}
                      </div>

                      {priorRevision ? (
                        <div className="space-y-4 text-xs font-mono">
                          {/* Title Comparison */}
                          {priorRevision.title !== project.title && (
                            <div className="space-y-1">
                              <div className="text-[10px] uppercase text-titanium-muted font-bold">Title Modification:</div>
                              <div className="p-2 rounded bg-rose-500/10 border border-rose-500/20 text-rose-300">
                                - {priorRevision.title}
                              </div>
                              <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                                + {project.title}
                              </div>
                            </div>
                          )}

                          {/* Problem Statement Diff */}
                          <div className="space-y-1">
                            <div className="text-[10px] uppercase text-titanium-muted font-bold">Problem Statement Evolution:</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-rose-500/20 space-y-1 font-sans">
                                <span className="text-[10px] font-mono text-rose-400 font-bold block">Previous Version:</span>
                                <p className="text-titanium-secondary leading-relaxed">{priorRevision.problemStatement}</p>
                              </div>
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-emerald-500/20 space-y-1 font-sans">
                                <span className="text-[10px] font-mono text-emerald-400 font-bold block">Current Revised Version:</span>
                                <p className="text-white leading-relaxed">{project.problemStatement}</p>
                              </div>
                            </div>
                          </div>

                          {/* Solution Architecture Diff */}
                          <div className="space-y-1">
                            <div className="text-[10px] uppercase text-titanium-muted font-bold">Solution Architecture Evolution:</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-rose-500/20 space-y-1 font-sans">
                                <span className="text-[10px] font-mono text-rose-400 font-bold block">Previous Version:</span>
                                <p className="text-titanium-secondary leading-relaxed">{priorRevision.solutionArchitecture}</p>
                              </div>
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-emerald-500/20 space-y-1 font-sans">
                                <span className="text-[10px] font-mono text-emerald-400 font-bold block">Current Revised Version:</span>
                                <p className="text-white leading-relaxed">{project.solutionArchitecture}</p>
                              </div>
                            </div>
                          </div>

                          {/* Bill of Materials (BOM) Diff */}
                          <div className="space-y-2">
                            <div className="text-[10px] uppercase text-titanium-muted font-bold">Bill of Materials (BOM) Comparison:</div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-2">
                                <span className="text-[10px] text-titanium-muted font-bold block">Previous BOM ({priorRevision.billOfMaterials.length} items):</span>
                                <div className="space-y-1">
                                  {priorRevision.billOfMaterials.map((b, i) => (
                                    <div key={b.id || i} className="p-1.5 rounded bg-obsidian-card text-[11px] flex justify-between">
                                      <span className="text-titanium-secondary">{b.item}</span>
                                      <span className="text-titanium-muted">{b.cost}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="p-3 rounded-xl bg-obsidian-surface border border-vedic-gold/20 space-y-2">
                                <span className="text-[10px] text-vedic-gold font-bold block">Current BOM ({project.billOfMaterials?.length || 0} items):</span>
                                <div className="space-y-1">
                                  {project.billOfMaterials?.map((b, i) => {
                                    const wasInPrior = priorRevision.billOfMaterials.some((pb) => pb.item.toLowerCase() === b.item.toLowerCase());
                                    return (
                                      <div
                                        key={b.id || i}
                                        className={`p-1.5 rounded text-[11px] flex justify-between ${
                                          !wasInPrior
                                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                                            : 'bg-obsidian-card text-white'
                                        }`}
                                      >
                                        <span>
                                          {!wasInPrior && <span className="font-bold mr-1 text-emerald-400">+</span>}
                                          {b.item}
                                        </span>
                                        <span className="text-vedic-amber">{b.cost}</span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>

                          {/* Revision History List */}
                          <div className="pt-3 border-t border-white/[0.06]">
                            <div className="text-[10px] uppercase text-titanium-muted font-bold mb-2">Full Revision Ledger:</div>
                            <div className="space-y-1.5">
                              {project.revisions?.map((rev, rIdx) => (
                                <div key={rIdx} className="p-2 rounded-lg bg-obsidian-card border border-white/[0.04] flex items-center justify-between text-[11px]">
                                  <span className="text-titanium-secondary">
                                    Rev #{project.revisions!.length - rIdx}: {rev.modifiedBy} ({rev.modifiedRole})
                                  </span>
                                  <span className="text-titanium-muted">{new Date(rev.timestamp).toLocaleString()}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="p-4 rounded-xl bg-obsidian-card border border-white/[0.06] text-xs font-mono text-titanium-muted text-center space-y-1">
                          <CheckCircle2 className="w-5 h-5 text-vedic-gold mx-auto" />
                          <div className="text-white font-bold">Initial Contributor Baseline</div>
                          <p>This project is at its pristine initial submission state with zero subsequent spec revisions.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Expandable Technical Details Drawer */}
                  {isExpanded && (
                    <div className="p-5 rounded-xl bg-obsidian-card/80 border border-white/[0.06] space-y-4 pt-4 text-xs font-sans">
                      <div className="space-y-1">
                        <div className="text-[10px] font-mono font-bold text-vedic-gold uppercase">
                          Problem Statement
                        </div>
                        <p className="text-titanium-secondary leading-relaxed font-sans">
                          {project.problemStatement}
                        </p>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[10px] font-mono font-bold text-vedic-gold uppercase">
                          Solution Architecture & Hardware Specs
                        </div>
                        <p className="text-titanium-secondary leading-relaxed font-sans">
                          {project.solutionArchitecture}
                        </p>
                        {project.prototypeSpecs && (
                          <div className="p-2.5 rounded-lg bg-obsidian-surface border border-white/[0.05] font-mono text-[11px] text-white">
                            {project.prototypeSpecs}
                          </div>
                        )}
                      </div>

                      {/* Bill of Materials (BOM) */}
                      {project.billOfMaterials && project.billOfMaterials.length > 0 && (
                        <div className="space-y-2">
                          <div className="text-[10px] font-mono font-bold text-vedic-gold uppercase">
                            Bill of Materials (BOM)
                          </div>
                          <div className="space-y-1 font-mono text-[11px]">
                            {project.billOfMaterials.map((bom, bIdx) => (
                              <div
                                key={bom.id || bIdx}
                                className="flex justify-between items-center p-2 rounded bg-obsidian-surface border border-white/[0.04]"
                              >
                                <span className="text-white font-bold">{bom.item}</span>
                                <span className="text-titanium-muted">{bom.purpose}</span>
                                <span className="text-vedic-amber">{bom.cost}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Inventors & Mentor */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.04] font-mono text-[11px]">
                        <div>
                          <span className="text-titanium-muted">Student Inventors:</span>
                          <ul className="text-white list-disc list-inside">
                            {project.studentInventors.map((inv, idx) => (
                              <li key={idx}>
                                {inv.name} ({inv.grade}) — {inv.role}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <span className="text-titanium-muted">Faculty Mentor:</span>
                          <div className="text-white font-bold">{project.facultyMentor.name}</div>
                          <div className="text-titanium-muted">{project.facultyMentor.designation}</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/[0.06]">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        className="text-xs font-mono text-titanium-secondary hover:text-white flex items-center gap-1 transition-colors"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-3.5 h-3.5" />
                            <span>Hide Details</span>
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-3.5 h-3.5" />
                            <span>Inspect Full Specs & BOM</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleDiffExpand(project.id)}
                        className={`text-xs font-mono flex items-center gap-1 transition-colors ${
                          isDiffExpanded
                            ? 'text-vedic-gold font-bold'
                            : 'text-titanium-secondary hover:text-vedic-gold'
                        }`}
                      >
                        <GitCompare className="w-3.5 h-3.5 text-vedic-amber" />
                        <span>{isDiffExpanded ? 'Close Diff' : 'View Revision Diff'}</span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {/* Edit Specs & Revise Button */}
                      {onEditProject && (actor.role === 'Apex Admin' || (isCampusAllowed && (!actor.cell || actor.cell === project.cell))) && !project.isLocked && (
                        <button
                          type="button"
                          onClick={() => onEditProject(project)}
                          className="px-3 py-1.5 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-titanium-secondary hover:text-white flex items-center gap-1.5"
                        >
                          <Edit3 className="w-3.5 h-3.5 text-vedic-gold" />
                          <span>Edit Specs</span>
                        </button>
                      )}

                      {/* Coordinator Actions */}
                      {actor.role === 'Campus Coordinator' && isCampusAllowed && project.status === 'Pending Review' && (
                        <>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleCoordinatorEndorse(project)}
                            className="px-4 py-1.5 rounded-lg bg-emerald-500 text-black font-mono text-xs font-bold hover:bg-emerald-400 transition-colors"
                          >
                            Endorse & Approve
                          </button>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setActionModalTarget({
                                type: 'project',
                                id: project.id,
                                action: 'REQUEST_REVISIONS',
                                title: project.title,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-amber-400"
                          >
                            Request Revisions
                          </button>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setActionModalTarget({
                                type: 'project',
                                id: project.id,
                                action: 'REJECT',
                                title: project.title,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-rose-400"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {/* Coordinator Isolation Warning */}
                      {actor.role === 'Campus Coordinator' && !isCampusAllowed && (
                        <span className="text-[11px] font-mono text-titanium-muted italic">
                          (Read-only: Scoped to {CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.shortCode})
                        </span>
                      )}

                      {/* Dean SIC Actions */}
                      {actor.role === 'Apex Admin' && (!project.deanSeal || project.status !== 'Approved') && (
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => setSealModalTarget(project)}
                          className="px-4 py-1.5 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-all flex items-center gap-1.5 shadow-lg"
                        >
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>{project.deanSeal ? 'Update Dean Seal' : 'Ratify with Dean Audit Seal'}</span>
                        </button>
                      )}

                      {actor.role === 'Apex Admin' && project.status !== 'Approved' && (
                        <>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setActionModalTarget({
                                type: 'project',
                                id: project.id,
                                action: 'REQUEST_REVISIONS',
                                title: project.title,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-amber-400"
                          >
                            Request Revisions
                          </button>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setActionModalTarget({
                                type: 'project',
                                id: project.id,
                                action: 'REJECT',
                                title: project.title,
                              })
                            }
                            className="px-3 py-1.5 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-rose-400"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {/* Student view indicator */}
                      {actor.role === 'Student Cell Lead' && (
                        <span className="text-[11px] font-mono text-titanium-muted">
                          Status: {project.status} (Audit approval pending faculty coordinator)
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Gallery Moments List */}
      {activeType === 'gallery' && (
        <div className="space-y-4">
          {filteredGallery.length === 0 ? (
            <div className="p-12 rounded-3xl bg-obsidian-surface border border-white/[0.06] text-center space-y-2">
              <Camera className="w-8 h-8 text-titanium-muted mx-auto" />
              <h3 className="text-base font-serif font-bold text-white">No gallery moments found</h3>
              <p className="text-xs text-titanium-secondary font-mono">
                No moments match the active filter criteria.
              </p>
            </div>
          ) : (
            filteredGallery.map((moment) => {
              const isCampusAllowed =
                actor.role === 'Apex Admin' || moment.campusSlug === actor.campusId;

              return (
                <div
                  key={moment.id}
                  className="p-5 rounded-2xl bg-obsidian-surface border border-white/[0.08] flex flex-col sm:flex-row gap-5 items-start"
                >
                  <div className="relative w-full sm:w-48 aspect-[16/10] rounded-xl overflow-hidden bg-obsidian-raised shrink-0">
                    <Image
                      src={moment.image || '/images/sic-anveshan.jpg'}
                      alt={moment.title}
                      fill
                      className="object-cover"
                      sizes="200px"
                    />
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-vedic-gold font-bold">
                        {CAMPUS_BRIEFS[moment.campusSlug]?.displayName} · {moment.date}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          moment.status === 'Approved'
                            ? 'bg-emerald-500/10 text-emerald-400'
                            : moment.status === 'Rejected'
                            ? 'bg-rose-500/10 text-rose-400'
                            : 'bg-amber-400/10 text-amber-400'
                        }`}
                      >
                        {moment.status}
                      </span>
                    </div>

                    <h4 className="text-base font-serif font-bold text-white">{moment.title}</h4>
                    <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                      {moment.caption}
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.05] text-xs font-mono text-titanium-muted">
                      <span>Focus: {moment.studentFocus}</span>

                      {actor.role !== 'Student Cell Lead' && isCampusAllowed && moment.status !== 'Approved' && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleGalleryApprove(moment)}
                            className="px-3 py-1 rounded-lg bg-emerald-500 text-black font-bold text-xs hover:bg-emerald-400"
                          >
                            Approve Moment
                          </button>
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() =>
                              setActionModalTarget({
                                type: 'gallery',
                                id: moment.id,
                                action: 'REJECT',
                                title: moment.title,
                              })
                            }
                            className="px-3 py-1 rounded-lg bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] font-mono text-xs text-rose-400"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}

      {/* Universal Dean Seal Ratification Modal */}
      {sealModalTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-lg w-full p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-vedic-gold/50 shadow-2xl space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-vedic-gold text-black flex items-center justify-center font-serif font-bold text-xl shadow-lg shrink-0">
                VS
              </div>
              <div>
                <h3 className="text-lg font-serif font-bold text-white">
                  Universal Dean Ratification Seal
                </h3>
                <p className="text-xs font-mono text-vedic-amber">
                  Mr. Vishal Sanwatsar · Universal Dean SIC
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-obsidian-card border border-white/[0.08] space-y-2 text-xs font-mono">
              <div className="text-titanium-muted">Project:</div>
              <div className="text-white font-bold">{sealModalTarget.title}</div>
              <div className="text-titanium-muted">
                Origin: {CAMPUS_BRIEFS[sealModalTarget.campusId]?.displayName} ({sealModalTarget.cell})
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-titanium-secondary">
                Dean Evaluation Remarks & Seal Attestation:
              </label>
              <textarea
                rows={3}
                value={sealRemarks}
                onChange={(e) => setSealRemarks(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold leading-relaxed"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/[0.06]">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => setSealModalTarget(null)}
                className="px-4 py-2 rounded-xl bg-obsidian-card text-xs font-mono text-titanium-muted hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleDeanApprove}
                className="px-6 py-2 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-all flex items-center gap-1.5 shadow-xl"
              >
                <ShieldCheck className="w-4 h-4 text-black" />
                <span>Apply Dean Seal & Ratify Live</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Revision / Reject Modal */}
      {actionModalTarget && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="max-w-md w-full p-6 rounded-3xl bg-obsidian-surface border border-white/[0.1] shadow-2xl space-y-4">
            <h3 className="text-base font-serif font-bold text-white">
              {actionModalTarget.action === 'REQUEST_REVISIONS'
                ? 'Request Revisions'
                : 'Reject Submission'}
            </h3>
            <p className="text-xs text-titanium-muted font-mono">{actionModalTarget.title}</p>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-titanium-secondary">
                Audit Feedback Notes for Submitter:
              </label>
              <textarea
                rows={3}
                value={actionNotes}
                onChange={(e) => setActionNotes(e.target.value)}
                placeholder="Specify required corrections to BOM, hardware specs, or test data..."
                className="w-full px-3 py-2 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => setActionModalTarget(null)}
                className="px-4 py-2 rounded-xl bg-obsidian-card text-xs font-mono text-titanium-muted hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isProcessing}
                onClick={handleExecuteModalAction}
                className={`px-5 py-2 rounded-xl font-mono text-xs font-bold ${
                  actionModalTarget.action === 'REQUEST_REVISIONS'
                    ? 'bg-amber-400 text-black hover:bg-amber-300'
                    : 'bg-rose-500 text-white hover:bg-rose-600'
                }`}
              >
                Confirm Action
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
