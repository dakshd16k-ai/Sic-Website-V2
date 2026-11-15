'use client';

import React from 'react';
import { ShieldCheck, Users, Sparkles, Building2, Layers, CheckCircle2 } from 'lucide-react';
import { PortalActor, PortalRole, PRECONFIGURED_PERSONAS } from '../../lib/types/portal';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, CanonicalCampusSlug } from '../../lib/slugs';
import { CellType } from '../../lib/types';

interface PortalContextSwitcherProps {
  actor: PortalActor;
  onChangeActor: (newActor: PortalActor) => void;
}

export default function PortalContextSwitcher({ actor, onChangeActor }: PortalContextSwitcherProps) {
  const handleRoleChange = (role: PortalRole) => {
    if (role === 'Apex Admin') {
      onChangeActor({
        role: 'Apex Admin',
        name: 'Mr. Vishal Sanwatsar',
        campusId: 'all',
        email: 'dean.sic@choithramschool.com',
        avatarInitials: 'VS',
      });
    } else if (role === 'Campus Coordinator') {
      const defaultCampus = (actor.campusId && actor.campusId !== 'all') ? actor.campusId : 'manik-bagh';
      const facultyNames: Record<CanonicalCampusSlug, string> = {
        'manik-bagh': 'Mr. Mayank Godbole',
        'north-campus': 'Dr. Rajesh Sharma',
        'international': 'Mrs. Shalini Verma',
        'tirathbai-kalachand': 'Mr. Harish Wadhwani',
      };
      onChangeActor({
        role: 'Campus Coordinator',
        name: facultyNames[defaultCampus as CanonicalCampusSlug] || 'Faculty Coordinator',
        campusId: defaultCampus as CanonicalCampusSlug,
        avatarInitials: 'FC',
      });
    } else {
      const defaultCampus = (actor.campusId && actor.campusId !== 'all') ? actor.campusId : 'manik-bagh';
      onChangeActor({
        role: 'Student Cell Lead',
        name: 'Student Innovator',
        campusId: defaultCampus as CanonicalCampusSlug,
        cell: actor.cell || 'I-Cell',
        avatarInitials: 'SI',
      });
    }
  };

  const handleCampusChange = (campusSlug: CanonicalCampusSlug) => {
    if (actor.role === 'Campus Coordinator') {
      const facultyNames: Record<CanonicalCampusSlug, string> = {
        'manik-bagh': 'Mr. Mayank Godbole',
        'north-campus': 'Dr. Rajesh Sharma',
        'international': 'Mrs. Shalini Verma',
        'tirathbai-kalachand': 'Mr. Harish Wadhwani',
      };
      onChangeActor({
        ...actor,
        campusId: campusSlug,
        name: facultyNames[campusSlug] || actor.name,
      });
    } else {
      onChangeActor({
        ...actor,
        campusId: campusSlug,
      });
    }
  };

  const handleCellChange = (cell: CellType) => {
    onChangeActor({
      ...actor,
      cell,
    });
  };

  const activePersona = PRECONFIGURED_PERSONAS.find(
    (p) =>
      p.actor.role === actor.role &&
      (actor.role === 'Apex Admin' || p.actor.campusId === actor.campusId) &&
      (!p.actor.cell || p.actor.cell === actor.cell)
  );

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-obsidian-surface/90 border border-vedic-gold/25 shadow-xl space-y-4">
      {/* Switcher Bar Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.06] pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-vedic-amber animate-ping"></div>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-vedic-gold">
            Security Context & RBAC Switcher
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.06] text-titanium-muted">
            Live Interactive Simulator
          </span>
        </div>

        <div className="text-[11px] font-mono text-titanium-secondary flex items-center gap-2">
          <span className="text-titanium-muted">Active Profile:</span>
          <strong className="text-white font-bold">{actor.name}</strong>
          <span className="px-1.5 py-0.5 rounded bg-obsidian-card border border-white/[0.08] text-[10px] text-vedic-gold">
            {actor.role}
          </span>
        </div>
      </div>

      {/* Quick Persona Presets */}
      <div className="space-y-1.5">
        <div className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
          One-Click Test Personas:
        </div>
        <div className="flex flex-wrap gap-2">
          {PRECONFIGURED_PERSONAS.map((preset) => {
            const isSelected =
              preset.actor.role === actor.role &&
              (preset.actor.role === 'Apex Admin' || preset.actor.campusId === actor.campusId) &&
              (!preset.actor.cell || preset.actor.cell === actor.cell);

            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onChangeActor(preset.actor)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-vedic-gold text-black border-vedic-gold shadow-md font-bold'
                    : 'bg-obsidian-card text-titanium-secondary hover:text-white border-white/[0.08] hover:border-vedic-gold/40'
                }`}
              >
                {preset.actor.role === 'Apex Admin' && <ShieldCheck className="w-3.5 h-3.5" />}
                {preset.actor.role === 'Campus Coordinator' && <Building2 className="w-3.5 h-3.5" />}
                {preset.actor.role === 'Student Cell Lead' && <Sparkles className="w-3.5 h-3.5" />}
                <span>{preset.label}</span>
                <span className={`text-[10px] opacity-80 ${isSelected ? 'text-black' : 'text-titanium-muted'}`}>
                  ({preset.actor.role === 'Apex Admin' ? 'Apex Dean' : preset.actor.campusId})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Manual Fine-grained RBAC Controls */}
      <div className="pt-2 border-t border-white/[0.05] grid grid-cols-1 sm:grid-cols-3 gap-3">
        {/* Role Select */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-semibold text-titanium-muted uppercase">
            1. Role
          </label>
          <select
            value={actor.role}
            onChange={(e) => handleRoleChange(e.target.value as PortalRole)}
            className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          >
            <option value="Apex Admin">Apex Admin (Universal Dean)</option>
            <option value="Campus Coordinator">Campus Coordinator (Faculty)</option>
            <option value="Student Cell Lead">Student Cell Lead</option>
          </select>
        </div>

        {/* Campus Select (Disabled for Apex Admin which is consortium-wide) */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-semibold text-titanium-muted uppercase">
            2. Campus Scope
          </label>
          <select
            disabled={actor.role === 'Apex Admin'}
            value={actor.campusId || 'manik-bagh'}
            onChange={(e) => handleCampusChange(e.target.value as CanonicalCampusSlug)}
            className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {actor.role === 'Apex Admin' ? (
              <option value="all">Consortium-Wide (All 4 Campuses)</option>
            ) : (
              CANONICAL_CAMPUS_SLUGS.map((slug) => (
                <option key={slug} value={slug}>
                  {CAMPUS_BRIEFS[slug]?.displayName || slug}
                </option>
              ))
            )}
          </select>
        </div>

        {/* Cell Select (Active for Student Cell Lead) */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-semibold text-titanium-muted uppercase">
            3. Cell Scope
          </label>
          <select
            disabled={actor.role !== 'Student Cell Lead'}
            value={actor.cell || 'I-Cell'}
            onChange={(e) => handleCellChange(e.target.value as CellType)}
            className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="I-Cell">I-Cell (Innovation & Patents)</option>
            <option value="E-Cell">E-Cell (Venture & Incubation)</option>
            <option value="Good Earth">Good Earth (BioTech & Ecology)</option>
          </select>
        </div>
      </div>

      {/* Clearance & Isolation Invariant Note */}
      <div className="px-3.5 py-2.5 rounded-xl bg-obsidian-card/90 border border-white/[0.06] text-xs font-sans text-titanium-secondary flex items-start gap-2.5">
        <CheckCircle2 className="w-4 h-4 text-vedic-gold shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          {actor.role === 'Apex Admin' && (
            <span>
              <strong className="text-white font-mono">Consortium Clearance Active:</strong> As Universal Dean{' '}
              <strong className="text-vedic-gold">Mr. Vishal Sanwatsar</strong>, you possess consortium-wide authority to ratify innovations with the official Dean Audit Seal, lock records, and manage all campus portfolios.
            </span>
          )}
          {actor.role === 'Campus Coordinator' && (
            <span>
              <strong className="text-white font-mono">Campus Isolation Active:</strong> Scoped strictly to{' '}
              <strong className="text-vedic-amber">{CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.displayName}</strong>. You can review and endorse student submissions, edit your local campus company, and publish campus moments. Submissions from other campuses are read-only.
            </span>
          )}
          {actor.role === 'Student Cell Lead' && (
            <span>
              <strong className="text-white font-mono">Cell Scoped Contributor:</strong> Scoped to{' '}
              <strong className="text-vedic-amber">{CAMPUS_BRIEFS[actor.campusId as CanonicalCampusSlug]?.shortCode} · {actor.cell}</strong>. You can draft new inventions, update specifications, and submit moments to the review queue. Approvals require coordinator or Dean signoff.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
