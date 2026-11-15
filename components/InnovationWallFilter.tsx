'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { InnovationProject } from '../lib/types';
import {
  Search,
  Sparkles,
  Filter,
  ArrowRight,
  ShieldCheck,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  ExternalLink,
  Zap,
} from 'lucide-react';
import ProjectModal from './ProjectModal';
import Link from 'next/link';
import { getCampusUrl } from '../lib/slugs';

interface InnovationWallFilterProps {
  initialProjects: InnovationProject[];
  defaultCampus?: string;
  hideCampusFilter?: boolean;
}

export default function InnovationWallFilter({
  initialProjects,
  defaultCampus = 'all',
  hideCampusFilter = false,
}: InnovationWallFilterProps) {
  const [selectedCampus, setSelectedCampus] = useState<string>(defaultCampus);
  const [selectedCell, setSelectedCell] = useState<string>('all');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'grid' | 'ledger'>('grid');
  const [activeProject, setActiveProject] = useState<InnovationProject | null>(null);

  useEffect(() => {
    setSelectedCampus(defaultCampus);
  }, [defaultCampus]);

  // Read URL query parameters for deep-linking (e.g. ?inspect=<slug> or ?project=<slug>)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const inspectSlug = params.get('inspect') || params.get('project');
      if (inspectSlug) {
        const found = initialProjects.find(
          (p) => p.slug === inspectSlug || p.id === inspectSlug
        );
        if (found) {
          setActiveProject(found);
        }
      }
      const campusParam = params.get('campus');
      if (campusParam && !hideCampusFilter) {
        setSelectedCampus(campusParam);
      }
      const cellParam = params.get('cell');
      if (cellParam) {
        setSelectedCell(cellParam);
      }
      const stageParam = params.get('stage');
      if (stageParam) {
        setSelectedStage(stageParam);
      }
      const qParam = params.get('q');
      if (qParam) {
        setSearchQuery(qParam);
      }
    }
  }, [initialProjects, hideCampusFilter]);

  const handleOpenProject = (project: InnovationProject) => {
    setActiveProject(project);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('inspect', project.slug);
      window.history.replaceState(null, '', url.toString());
    }
  };

  const handleCloseProject = () => {
    setActiveProject(null);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.delete('inspect');
      url.searchParams.delete('project');
      const cleanUrl = url.searchParams.toString()
        ? `${url.pathname}?${url.searchParams.toString()}`
        : url.pathname;
      window.history.replaceState(null, '', cleanUrl);
    }
  };

  const campuses = [
    { id: 'all', label: 'All Campuses' },
    { id: 'manik-bagh', label: 'Manik Bagh' },
    { id: 'north-campus', label: 'North Campus' },
    { id: 'international', label: 'Choithram Intl' },
    { id: 'tirathbai-kalachand', label: 'Tirathbai Kalachand' },
  ];

  const cells = [
    { id: 'all', label: 'All Cells' },
    { id: 'I-Cell', label: 'I-Cell (Innovation)', color: 'text-cell-i-text' },
    { id: 'E-Cell', label: 'E-Cell (Venture)', color: 'text-vedic-amber' },
    { id: 'Good Earth', label: 'Good Earth (Green)', color: 'text-cell-earth-text' },
  ];

  const stages = [
    { id: 'all', label: 'All Stages' },
    { id: 'Ideation', label: 'Ideation' },
    { id: 'Prototype', label: 'Prototype' },
    { id: 'Validation', label: 'Validation' },
    { id: 'Production/Market', label: 'Market Active' },
  ];

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((p) => {
      if (selectedCampus !== 'all' && p.campusId !== selectedCampus) {
        return false;
      }
      if (selectedCell !== 'all' && p.cell !== selectedCell) {
        return false;
      }
      if (selectedStage !== 'all' && p.stage !== selectedStage) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase().trim();
        const matchesTitle = p.title.toLowerCase().includes(q);
        const matchesSummary = p.summary.toLowerCase().includes(q);
        const matchesDomain = p.domain.toLowerCase().includes(q);
        const matchesTags = p.tags.some((t) => t.toLowerCase().includes(q));
        const matchesInventors = p.studentInventors.some((inv) =>
          inv.name.toLowerCase().includes(q)
        );
        if (!matchesTitle && !matchesSummary && !matchesDomain && !matchesTags && !matchesInventors) {
          return false;
        }
      }
      return true;
    });
  }, [initialProjects, selectedCampus, selectedCell, selectedStage, searchQuery]);

  return (
    <div className="space-y-6">
      {/* Tool-Grade Search & Control Plane */}
      <div className="p-4 sm:p-6 rounded-2xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-4">
        {/* Row 1: Search and View Mode Switcher */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="relative w-full sm:flex-1">
            <Search className="w-4 h-4 text-titanium-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search inventions by title, domain, keyword, or student inventor name..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-obsidian-raised text-xs sm:text-sm text-titanium-primary placeholder:text-titanium-muted border border-white/[0.06] focus:outline-none focus:border-vedic-gold/60 transition-colors font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-titanium-muted hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-obsidian-raised border border-white/[0.06] self-end sm:self-auto">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-obsidian-card text-white border border-white/[0.1] shadow-sm'
                  : 'text-titanium-muted hover:text-white'
              }`}
              title="Architectural Grid View"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Grid</span>
            </button>
            <button
              onClick={() => setViewMode('ledger')}
              className={`p-2 rounded-lg text-xs font-mono flex items-center gap-1.5 transition-colors ${
                viewMode === 'ledger'
                  ? 'bg-obsidian-card text-white border border-white/[0.1] shadow-sm'
                  : 'text-titanium-muted hover:text-white'
              }`}
              title="Telemetry Ledger Table View"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Ledger</span>
            </button>
          </div>
        </div>

        {/* Row 2: Tactical Filter Chips */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-white/[0.04]">
          {/* Campuses Filter Pills */}
          {!hideCampusFilter && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider mr-1">
                Campus:
              </span>
              {campuses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setSelectedCampus(c.id)}
                  className={`btn-tactile px-3 py-1 rounded-lg text-xs font-mono transition-all border ${
                    selectedCampus === c.id
                      ? 'bg-vedic-gold/15 text-vedic-light border-vedic-gold/40 shadow-sm'
                      : 'bg-obsidian-raised text-titanium-secondary hover:text-white border-white/[0.05]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}

          {/* Cell & Stage Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider mr-1">
                Cell:
              </span>
              {cells.map((cell) => (
                <button
                  key={cell.id}
                  onClick={() => setSelectedCell(cell.id)}
                  className={`btn-tactile px-3 py-1 rounded-lg text-xs font-mono transition-all border ${
                    selectedCell === cell.id
                      ? 'bg-white/[0.1] text-white border-white/[0.2] font-semibold'
                      : 'bg-obsidian-raised text-titanium-secondary hover:text-white border-white/[0.05]'
                  }`}
                >
                  {cell.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-mono font-semibold text-titanium-muted uppercase tracking-wider">
                Stage:
              </span>
              <select
                value={selectedStage}
                onChange={(e) => setSelectedStage(e.target.value)}
                className="px-3 py-1 rounded-lg text-xs font-mono bg-obsidian-raised text-titanium-primary border border-white/[0.08] focus:outline-none focus:border-vedic-gold/60"
              >
                {stages.map((s) => (
                  <option key={s.id} value={s.id} className="bg-obsidian-surface text-white">
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Telemetry Status Bar */}
      <div className="flex items-center justify-between text-xs font-mono text-titanium-muted px-1">
        <span>
          Showing <strong className="text-white">{filteredProjects.length}</strong> authenticated innovations
        </span>
        {(selectedCampus !== defaultCampus ||
          selectedCell !== 'all' ||
          selectedStage !== 'all' ||
          searchQuery.trim() !== '') && (
          <button
            onClick={() => {
              setSelectedCampus(defaultCampus);
              setSelectedCell('all');
              setSelectedStage('all');
              setSearchQuery('');
            }}
            className="text-vedic-gold hover:underline font-mono text-xs"
          >
            Reset active filters
          </button>
        )}
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 p-8 rounded-2xl bg-obsidian-surface border border-white/[0.06] space-y-3">
          <div className="w-12 h-12 rounded-xl bg-obsidian-card flex items-center justify-center mx-auto text-titanium-muted border border-white/[0.06]">
            <Filter className="w-5 h-5 text-vedic-gold" />
          </div>
          <h3 className="text-base font-bold text-white font-serif">No Innovations Matching Filter</h3>
          <p className="text-xs text-titanium-muted max-w-sm mx-auto font-sans">
            Adjust your keyword query, campus selection, or stage criteria in the control plane above.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        /* ═══ VIEW MODE 1: ARCHITECTURAL GRID ═══ */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const cellColor =
              project.cell === 'I-Cell'
                ? 'border-cell-i/30 text-cell-i-text bg-cell-i/10'
                : project.cell === 'E-Cell'
                ? 'border-vedic-gold/30 text-vedic-light bg-vedic-gold/10'
                : 'border-cell-earth/30 text-cell-earth-text bg-cell-earth/10';

            return (
              <div
                key={project.id}
                onClick={() => handleOpenProject(project)}
                className="group relative flex flex-col justify-between p-6 rounded-2xl bg-obsidian-surface border border-white/[0.07] hover:border-vedic-gold/40 hover:bg-obsidian-card shadow-lg hover:shadow-2xl transition-all duration-200 cursor-pointer"
              >
                <div className="space-y-4">
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold border ${cellColor}`}>
                      {project.cell}
                    </span>
                    <span className="text-[10px] text-titanium-muted bg-obsidian-raised px-2 py-0.5 rounded border border-white/[0.05]">
                      {project.stage}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-serif font-bold text-white group-hover:text-vedic-light transition-colors line-clamp-2">
                    {project.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-titanium-secondary leading-relaxed line-clamp-3 font-sans">
                    {project.summary}
                  </p>

                  {/* Key Metric Telemetry Highlight */}
                  <div className="p-3 rounded-xl bg-obsidian-raised border border-white/[0.05] text-[11px] font-mono text-vedic-amber flex items-start justify-between gap-2">
                    <span className="flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-vedic-amber shrink-0" />
                      <span className="line-clamp-2">{project.metrics}</span>
                    </span>
                    <span className="text-[10px] text-titanium-muted shrink-0 uppercase tracking-wider">Verified</span>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.05] space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-titanium-muted truncate max-w-[150px]">
                      {project.campusName.replace('Choithram School, ', '')}
                    </span>
                    <span className="text-vedic-gold font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Inspect Specs <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-obsidian-card text-titanium-muted"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* ═══ VIEW MODE 2: STRIPE-GRADE TELEMETRY LEDGER TABLE ═══ */
        <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-obsidian-surface shadow-xl">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-white/[0.08] bg-obsidian-card text-titanium-muted text-[10px] uppercase tracking-wider">
                <th className="py-3.5 px-4 font-semibold">Innovation Title & Domain</th>
                <th className="py-3.5 px-4 font-semibold">Campus Origin</th>
                <th className="py-3.5 px-4 font-semibold">Cell Wing</th>
                <th className="py-3.5 px-4 font-semibold">Stage</th>
                <th className="py-3.5 px-4 font-semibold">Audited Telemetry Metric</th>
                <th className="py-3.5 px-4 font-semibold text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {filteredProjects.map((project) => (
                <tr
                  key={project.id}
                  onClick={() => handleOpenProject(project)}
                  className="hover:bg-obsidian-card/80 transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4 max-w-xs">
                    <div className="font-sans font-bold text-white group-hover:text-vedic-light transition-colors truncate">
                      {project.title}
                    </div>
                    <div className="text-[10px] text-titanium-muted truncate">{project.domain}</div>
                  </td>
                  <td className="py-3.5 px-4 text-titanium-secondary whitespace-nowrap">
                    {project.campusName.replace('Choithram School, ', '')}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white/[0.05] text-vedic-gold border border-white/[0.06]">
                      {project.cell}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-titanium-muted whitespace-nowrap">
                    {project.stage}
                  </td>
                  <td className="py-3.5 px-4 text-vedic-amber font-mono text-[11px] max-w-xs truncate">
                    {project.metrics}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenProject(project);
                      }}
                      className="px-2.5 py-1 rounded bg-obsidian-raised hover:bg-obsidian-card text-[11px] text-vedic-gold border border-white/[0.07] hover:border-vedic-gold transition-colors inline-flex items-center gap-1"
                    >
                      Specs <ArrowRight className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Deep Case-Study Inspector Modal */}
      <ProjectModal
        project={activeProject}
        onClose={handleCloseProject}
      />
    </div>
  );
}
