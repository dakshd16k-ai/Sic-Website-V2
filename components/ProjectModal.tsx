'use client';

import React, { useEffect } from 'react';
import { InnovationProject } from '../lib/types';
import {
  X,
  Sparkles,
  User,
  Award,
  CheckCircle2,
  Globe,
  Cpu,
  ShieldCheck,
  ArrowRight,
  ExternalLink,
  Layers,
  BookOpen,
} from 'lucide-react';
import Link from 'next/link';
import { getCampusUrl } from '../lib/slugs';

interface ProjectModalProps {
  project: InnovationProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl animate-fadeIn"
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian-surface border border-white/[0.1] shadow-[0_25px_60px_rgba(0,0,0,0.9)] p-6 sm:p-9 space-y-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="btn-tactile absolute top-6 right-6 p-2 rounded-xl text-titanium-muted hover:text-white bg-obsidian-raised border border-white/[0.06] hover:border-white/[0.15] transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Telemetry Metadata */}
        <div className="space-y-3.5 pr-10">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-0.5 rounded bg-vedic-gold/15 text-vedic-light border border-vedic-gold/40 font-bold uppercase">
              {project.cell}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-obsidian-card text-titanium-secondary border border-white/[0.06]">
              {project.domain}
            </span>
            <span className="px-2.5 py-0.5 rounded bg-obsidian-raised text-white border border-white/[0.06]">
              Stage: {project.stage}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight leading-snug">
            {project.title}
          </h2>

          <div className="text-xs font-mono text-titanium-muted flex flex-wrap items-center gap-3">
            <span>Originating Campus:</span>
            <Link
              href={getCampusUrl(project.campusId)}
              onClick={onClose}
              className="text-vedic-amber hover:text-white font-semibold underline underline-offset-4"
            >
              {project.campusName}
            </Link>
            <span className="text-white/[0.1]">/</span>
            <span className="flex items-center gap-1 text-titanium-secondary">
              <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
              Adjudicated under Apex Dean Vishal Sanwatsar
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="p-5 rounded-2xl bg-obsidian-card border border-white/[0.06] text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
          {project.summary}
        </div>

        {/* Problem Statement vs Engineered Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-obsidian-card/70 border border-white/[0.06] space-y-2">
            <div className="text-[10px] font-mono font-semibold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>●</span> The Real-World Malwa Challenge
            </div>
            <p className="text-xs text-titanium-secondary leading-relaxed font-sans">
              {project.problemStatement}
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-obsidian-card/70 border border-white/[0.06] space-y-2">
            <div className="text-[10px] font-mono font-semibold text-cell-earth-text uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" /> Engineered Solution Architecture
            </div>
            <p className="text-xs text-titanium-secondary leading-relaxed font-sans">
              {project.solutionArchitecture}
            </p>
          </div>
        </div>

        {/* Prototype Technical Specs (Hardware CAD / Slicing) */}
        {project.prototypeSpecs && (
          <div className="p-4 rounded-2xl bg-obsidian-card border border-white/[0.08] space-y-1.5">
            <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-3.5 h-3.5 text-vedic-amber" />
              <span>Laboratory Prototype Specifications</span>
            </div>
            <p className="text-xs font-mono text-white/90">
              {project.prototypeSpecs}
            </p>
          </div>
        )}

        {/* Verified Impact Telemetry */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-obsidian-card to-obsidian-raised border border-vedic-gold/30 flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-vedic-gold/15 border border-vedic-gold/30 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5 text-vedic-amber" />
          </div>
          <div>
            <div className="text-[10px] font-mono font-semibold text-vedic-gold uppercase tracking-wider">
              Measured Empirical Impact / Proof-of-Concept Metric
            </div>
            <div className="text-sm font-mono font-bold text-white">
              {project.metrics}
            </div>
          </div>
        </div>

        {/* Student Inventors & Faculty Mentors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
          {/* Student Team */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
              Student Inventors & Roles
            </div>
            <div className="space-y-2">
              {project.studentInventors.map((inv, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-obsidian-card border border-white/[0.05] text-xs font-mono"
                >
                  <div className="w-7 h-7 rounded-lg bg-obsidian-raised text-vedic-gold flex items-center justify-center font-bold text-xs border border-white/[0.07]">
                    {inv.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold text-white">{inv.name}</div>
                    <div className="text-[10px] text-titanium-muted">
                      {inv.grade} · {inv.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Faculty Mentor & SDGs */}
          <div className="space-y-3">
            <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
              Faculty Lab Mentor
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-obsidian-card border border-white/[0.05] text-xs font-mono">
              <div className="w-8 h-8 rounded-lg bg-obsidian-raised text-vedic-amber flex items-center justify-center font-bold text-xs border border-white/[0.07]">
                {project.facultyMentor.name.charAt(0)}
              </div>
              <div>
                <div className="font-bold text-white">
                  {project.facultyMentor.name}
                </div>
                <div className="text-[10px] text-titanium-muted">
                  {project.facultyMentor.designation}
                </div>
              </div>
            </div>

            {/* UN SDG Alignments */}
            <div className="pt-2 space-y-2">
              <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3 h-3 text-cell-earth" /> UN SDG Alignments
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.sdgAlignments.map((sdg, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-0.5 rounded text-[10px] font-mono bg-obsidian-raised text-titanium-secondary border border-white/[0.06]"
                  >
                    {sdg}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-5 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5 font-mono text-[10px] text-titanium-muted">
            {project.tags.map((t, i) => (
              <span key={i} className="px-2 py-0.5 rounded bg-obsidian-card">
                #{t}
              </span>
            ))}
          </div>

          <button
            onClick={onClose}
            className="btn-tactile px-5 py-2 rounded-xl text-xs font-mono font-semibold text-titanium-secondary hover:text-white bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.08] transition-colors"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
}
