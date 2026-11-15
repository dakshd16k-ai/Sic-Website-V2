'use client';

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Layers,
  Cpu,
  TrendingUp,
  Leaf,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Eye,
  ShieldCheck,
  Send,
  Building2,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { PortalActor, BOMItem, StudentInventorInput, PortalProject } from '../../lib/types/portal';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, CanonicalCampusSlug } from '../../lib/slugs';
import { CellType, ProjectStage } from '../../lib/types';
import { submitProjectAction, updateProjectAction } from '../../app/portal/actions';

interface ProjectWizardTabProps {
  actor: PortalActor;
  onProjectCreated: (project: PortalProject) => void;
  editingProject?: PortalProject | null;
  onCancelEdit?: () => void;
  allProjects?: PortalProject[];
}

const PRESET_PROTOTYPE_PHOTOS = [
  { label: 'Acoustic & ATL Prototyping', url: '/images/sic-anveshan.jpg' },
  { label: 'Embedded Telemetry & IoT', url: '/images/sic-cbse-science.jpg' },
  { label: 'Fluid Automation & Robotics', url: '/images/sic-shakti-pumps-visit.jpg' },
  { label: 'Agritech Sensor Arrays', url: '/images/sic-plantation-drive.jpg' },
];

const SDG_PRESETS = [
  'SDG 7: Affordable & Clean Energy',
  'SDG 9: Industry, Innovation & Infrastructure',
  'SDG 11: Sustainable Cities & Communities',
  'SDG 12: Responsible Consumption',
  'SDG 13: Climate Action',
  'SDG 3: Good Health & Well-Being',
  'SDG 4: Quality Education',
];

export default function ProjectWizardTab({
  actor,
  onProjectCreated,
  editingProject,
  onCancelEdit,
  allProjects = [],
}: ProjectWizardTabProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successResult, setSuccessResult] = useState<PortalProject | null>(null);

  // Active editing project ID
  const [editingId, setEditingId] = useState<string | null>(editingProject ? editingProject.id : null);

  // Form Fields
  const [title, setTitle] = useState(editingProject ? editingProject.title : '');
  const [campusId, setCampusId] = useState<CanonicalCampusSlug>(
    editingProject
      ? editingProject.campusId
      : (actor.campusId && actor.campusId !== 'all')
      ? (actor.campusId as CanonicalCampusSlug)
      : 'manik-bagh'
  );
  const [cell, setCell] = useState<CellType>(
    editingProject ? editingProject.cell : (actor.cell || 'I-Cell')
  );
  const [domain, setDomain] = useState(
    editingProject ? editingProject.domain : 'IoT Embedded Systems & Edge Computing'
  );
  const [stage, setStage] = useState<ProjectStage>(
    editingProject ? editingProject.stage : 'Prototype'
  );

  const [summary, setSummary] = useState(editingProject ? editingProject.summary : '');
  const [problemStatement, setProblemStatement] = useState(
    editingProject ? editingProject.problemStatement : ''
  );
  const [solutionArchitecture, setSolutionArchitecture] = useState(
    editingProject ? editingProject.solutionArchitecture : ''
  );
  const [metrics, setMetrics] = useState(
    editingProject ? editingProject.metrics : '99.4% Telemetry reliability across field test.'
  );
  const [tagsInput, setTagsInput] = useState(
    editingProject ? editingProject.tags.join(', ') : 'Hardware, IoT, Sensors, Edge AI'
  );
  const [selectedSdgs, setSelectedSdgs] = useState<string[]>(
    editingProject?.sdgAlignments || ['SDG 9: Industry, Innovation & Infrastructure']
  );

  // Inventors
  const [inventors, setInventors] = useState<StudentInventorInput[]>(
    editingProject && editingProject.studentInventors.length > 0
      ? editingProject.studentInventors
      : [
          {
            name: actor.role === 'Student Cell Lead' ? actor.name : 'Aarav Sharma',
            grade: 'Grade 11-A',
            role: 'Chief Hardware Architect',
          },
        ]
  );

  // Faculty Mentor
  const [mentorName, setMentorName] = useState(
    editingProject
      ? editingProject.facultyMentor.name
      : actor.role === 'Campus Coordinator'
      ? actor.name
      : 'Mr. Mayank Godbole'
  );
  const [mentorDesignation, setMentorDesignation] = useState(
    editingProject
      ? editingProject.facultyMentor.designation
      : 'ATL Lab Lead & Faculty Mentor'
  );

  // Specs & BOM
  const [prototypeSpecs, setPrototypeSpecs] = useState(
    editingProject?.prototypeSpecs ||
      'ESP32-S3 Dual-Core Xtensa LX7 @ 240MHz, 8MB PSRAM, LoRa SX1262 Transceiver, 18650 LiFePO4 cells.'
  );
  const [prototypeImageUrl, setPrototypeImageUrl] = useState(
    editingProject?.prototypeImageUrl || '/images/sic-cbse-science.jpg'
  );
  const [bomItems, setBomItems] = useState<BOMItem[]>(
    editingProject?.billOfMaterials && editingProject.billOfMaterials.length > 0
      ? editingProject.billOfMaterials
      : [
          { id: 'bom-1', item: 'ESP32-S3 Microcontroller Module', cost: '₹650', purpose: 'Core edge compute & BLE transmitter' },
          { id: 'bom-2', item: 'LoRa 868MHz Transceiver Node', cost: '₹550', purpose: 'Long-range low-power mesh telemetry' },
        ]
  );

  // Populate form when editingProject changes
  useEffect(() => {
    if (editingProject) {
      setEditingId(editingProject.id);
      setTitle(editingProject.title);
      setCampusId(editingProject.campusId);
      setCell(editingProject.cell);
      setDomain(editingProject.domain);
      setStage(editingProject.stage);
      setSummary(editingProject.summary);
      setProblemStatement(editingProject.problemStatement);
      setSolutionArchitecture(editingProject.solutionArchitecture);
      setMetrics(editingProject.metrics);
      setTagsInput(editingProject.tags.join(', '));
      setSelectedSdgs(editingProject.sdgAlignments || []);
      setInventors(editingProject.studentInventors || []);
      setMentorName(editingProject.facultyMentor.name);
      setMentorDesignation(editingProject.facultyMentor.designation);
      setPrototypeSpecs(editingProject.prototypeSpecs || '');
      setPrototypeImageUrl(editingProject.prototypeImageUrl || '/images/sic-cbse-science.jpg');
      setBomItems(editingProject.billOfMaterials || []);
    }
  }, [editingProject]);

  // Synchronize campus and cell when actor changes
  useEffect(() => {
    if (actor.campusId && actor.campusId !== 'all') {
      setCampusId(actor.campusId as CanonicalCampusSlug);
    }
    if (actor.cell) {
      setCell(actor.cell);
    }
  }, [actor]);

  const handleAddInventor = () => {
    setInventors([...inventors, { name: '', grade: 'Grade 10', role: 'Hardware Co-Developer' }]);
  };

  const handleRemoveInventor = (index: number) => {
    if (inventors.length <= 1) return;
    setInventors(inventors.filter((_, i) => i !== index));
  };

  const handleUpdateInventor = (index: number, field: keyof StudentInventorInput, value: string) => {
    const updated = [...inventors];
    updated[index][field] = value;
    setInventors(updated);
  };

  const handleAddBomItem = () => {
    setBomItems([
      ...bomItems,
      { id: `bom-${Date.now()}`, item: '', cost: '₹0', purpose: '' },
    ]);
  };

  const handleRemoveBomItem = (index: number) => {
    setBomItems(bomItems.filter((_, i) => i !== index));
  };

  const handleUpdateBomItem = (index: number, field: keyof BOMItem, value: string) => {
    const updated = [...bomItems];
    updated[index][field] = value;
    setBomItems(updated);
  };

  const toggleSdg = (sdg: string) => {
    if (selectedSdgs.includes(sdg)) {
      setSelectedSdgs(selectedSdgs.filter((s) => s !== sdg));
    } else {
      setSelectedSdgs([...selectedSdgs, sdg]);
    }
  };

  const handleSubmit = async (submitStatus: 'Draft' | 'Pending Review' | 'Approved') => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      title,
      campusId,
      cell,
      domain,
      stage,
      summary,
      problemStatement,
      solutionArchitecture,
      studentInventors: inventors,
      facultyMentor: {
        name: mentorName,
        designation: mentorDesignation,
      },
      tags: tags.length > 0 ? tags : ['Innovation'],
      sdgAlignments: selectedSdgs,
      metrics,
      featured: false,
      prototypeSpecs,
      prototypeImageUrl,
      billOfMaterials: bomItems,
      status: submitStatus,
    };

    const res = editingId
      ? await updateProjectAction(editingId, payload, actor)
      : await submitProjectAction(payload, actor);

    setIsSubmitting(false);

    if (res.success) {
      setSuccessResult(res.project);
      onProjectCreated(res.project);
    } else {
      setErrorMessage(res.error);
    }
  };

  if (successResult) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-obsidian-surface border border-emerald-500/40 space-y-6 text-center max-w-2xl mx-auto shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {successResult.status === 'Approved' ? 'Consortium Ratified & Live' : 'Submitted to Review Queue'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            {successResult.title}
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
            {successResult.status === 'Approved'
              ? 'This invention has received the Universal Dean Audit Seal and is now published live on the Master Innovation Wall.'
              : `Your submission has been cataloged under ${CAMPUS_BRIEFS[successResult.campusId]?.displayName} and is pending Coordinator / Dean review.`}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-obsidian-card border border-white/[0.06] text-xs font-mono space-y-1 text-titanium-muted">
          <div>Project ID: <strong className="text-white">{successResult.id}</strong></div>
          <div>Slug: <strong className="text-vedic-gold">{successResult.slug}</strong></div>
          {successResult.deanSeal && (
            <div className="text-emerald-400">Dean Seal: {successResult.deanSeal.auditSignature}</div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => {
              setSuccessResult(null);
              setCurrentStep(1);
              setTitle('');
              setSummary('');
              setProblemStatement('');
              setSolutionArchitecture('');
            }}
            className="px-5 py-2.5 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-colors"
          >
            Submit Another Innovation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Revision Banner if editing */}
      {editingId && (
        <div className="p-4 rounded-2xl bg-cell-i/10 border border-cell-i/30 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-cell-i-text shrink-0" />
            <div>
              <div className="text-xs font-mono font-bold text-white">
                Revising Project: <span className="text-vedic-gold">{title || 'Untitled'}</span>
              </div>
              <div className="text-[11px] text-titanium-muted font-mono">
                Saving will generate a new revision snapshot and record changes in the consortium audit ledger.
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setTitle('');
              setSummary('');
              setProblemStatement('');
              setSolutionArchitecture('');
              if (onCancelEdit) onCancelEdit();
            }}
            className="px-3 py-1.5 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-titanium-muted hover:text-white transition-colors"
          >
            Start New Submission
          </button>
        </div>
      )}

      {/* Wizard Header & Progress Bar */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
              Step {currentStep} of 5
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              {currentStep === 1 && '1. Project Scope & Institutional Identity'}
              {currentStep === 2 && '2. Problem Statement & Architecture'}
              {currentStep === 3 && '3. Student Inventors & Faculty Mentor'}
              {currentStep === 4 && '4. Hardware Specs, BOM & Prototype Photo'}
              {currentStep === 5 && '5. Final Review & Consortium Wall Preview'}
            </h2>
          </div>

          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((stepNum) => (
              <button
                key={stepNum}
                type="button"
                onClick={() => setCurrentStep(stepNum)}
                className={`w-7 h-7 rounded-lg text-xs font-mono font-bold transition-all ${
                  currentStep === stepNum
                    ? 'bg-vedic-gold text-black'
                    : currentStep > stepNum
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-obsidian-card text-titanium-muted border border-white/[0.08]'
                }`}
              >
                {stepNum}
              </button>
            ))}
          </div>
        </div>

        {/* Step Progress Line */}
        <div className="w-full h-1 bg-obsidian-card rounded-full overflow-hidden">
          <div
            className="h-full bg-vedic-gold transition-all duration-300"
            style={{ width: `${(currentStep / 5) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Form Steps */}
      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        {/* STEP 1: Identity & Scope */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Project Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ultra-Low Power Agritech LoRa Node with Capacitive Moisture Array"
                className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-sm text-white focus:outline-none focus:border-vedic-gold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Campus Institution *
                </label>
                <select
                  disabled={actor.role !== 'Apex Admin'}
                  value={campusId}
                  onChange={(e) => setCampusId(e.target.value as CanonicalCampusSlug)}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                >
                  {CANONICAL_CAMPUS_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {CAMPUS_BRIEFS[slug]?.displayName}
                    </option>
                  ))}
                </select>
                {actor.role !== 'Apex Admin' && (
                  <p className="text-[10px] font-mono text-titanium-muted">
                    Scoped to assigned campus: {CAMPUS_BRIEFS[campusId]?.displayName}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Operational Cell *
                </label>
                <select
                  disabled={actor.role === 'Student Cell Lead'}
                  value={cell}
                  onChange={(e) => setCell(e.target.value as CellType)}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                >
                  <option value="I-Cell">I-Cell (Innovation & Patent Prototyping)</option>
                  <option value="E-Cell">E-Cell (Venture & Commercial Incubation)</option>
                  <option value="Good Earth">Good Earth (Sustainability & Ecological Tech)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Technical Domain / Field *
                </label>
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  placeholder="e.g. Assistive Robotics, BioMaterials, Clean Energy"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Maturity Stage *
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value as ProjectStage)}
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                >
                  <option value="Ideation">Ideation (CAD & Prior Art)</option>
                  <option value="Prototype">Prototype (Bench Hardware Model)</option>
                  <option value="Validation">Validation (Field Tested & Calibrated)</option>
                  <option value="Production/Market">Production / Market Pilot</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Problem & Solution */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Executive Abstract / Summary *
              </label>
              <textarea
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="A concise summary highlighting the novelty and operational outcome of the invention..."
                className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold leading-relaxed"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Empirical Problem Statement *
              </label>
              <textarea
                rows={3}
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                placeholder="What precise physical, ecological, or social limitation does this invention tackle? Detail prior bottlenecks..."
                className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold leading-relaxed"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Solution Architecture & Methodology *
              </label>
              <textarea
                rows={3}
                value={solutionArchitecture}
                onChange={(e) => setSolutionArchitecture(e.target.value)}
                placeholder="Detail the technical schematic, firmware architecture, or chemical synthesis workflow..."
                className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Empirical Metrics *
                </label>
                <input
                  type="text"
                  value={metrics}
                  onChange={(e) => setMetrics(e.target.value)}
                  placeholder="e.g. 48% reduction in latency; 0.12W consumption"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono font-semibold text-titanium-secondary">
                  Tags (comma separated) *
                </label>
                <input
                  type="text"
                  value={tagsInput}
                  onChange={(e) => setTagsInput(e.target.value)}
                  placeholder="Hardware, LoRa, ESP32, Solar"
                  className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                />
              </div>
            </div>

            {/* SDG Alignments */}
            <div className="space-y-2">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                UN Sustainable Development Goals (SDG) Alignments
              </label>
              <div className="flex flex-wrap gap-2">
                {SDG_PRESETS.map((sdg) => {
                  const isChecked = selectedSdgs.includes(sdg);
                  return (
                    <button
                      key={sdg}
                      type="button"
                      onClick={() => toggleSdg(sdg)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                        isChecked
                          ? 'bg-vedic-gold/15 text-vedic-gold border-vedic-gold/40'
                          : 'bg-obsidian-card text-titanium-muted border-white/[0.06] hover:text-white'
                      }`}
                    >
                      {sdg}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Inventors & Mentor */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-semibold text-white">
                  Student Inventors ({inventors.length})
                </label>
                <button
                  type="button"
                  onClick={handleAddInventor}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] text-vedic-gold flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Inventor</span>
                </button>
              </div>

              <div className="space-y-3">
                {inventors.map((inv, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-obsidian-card border border-white/[0.06] grid grid-cols-1 sm:grid-cols-3 gap-3 items-center relative"
                  >
                    <div>
                      <input
                        type="text"
                        value={inv.name}
                        onChange={(e) => handleUpdateInventor(idx, 'name', e.target.value)}
                        placeholder="Student Full Name"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        value={inv.grade}
                        onChange={(e) => handleUpdateInventor(idx, 'grade', e.target.value)}
                        placeholder="Grade / Section (e.g. Grade 11-A)"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={inv.role}
                        onChange={(e) => handleUpdateInventor(idx, 'role', e.target.value)}
                        placeholder="Role (e.g. Lead Prototyper)"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
                      />
                      {inventors.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveInventor(idx)}
                          className="p-2 text-titanium-muted hover:text-rose-400 transition-colors"
                          title="Remove inventor"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Faculty Mentor */}
            <div className="p-5 rounded-2xl bg-obsidian-card/80 border border-white/[0.08] space-y-4">
              <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider">
                Assigned Faculty Mentor
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-titanium-secondary">
                    Faculty Name *
                  </label>
                  <input
                    type="text"
                    value={mentorName}
                    onChange={(e) => setMentorName(e.target.value)}
                    placeholder="e.g. Mr. Mayank Godbole"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-titanium-secondary">
                    Designation *
                  </label>
                  <input
                    type="text"
                    value={mentorDesignation}
                    onChange={(e) => setMentorDesignation(e.target.value)}
                    placeholder="e.g. ATL Lab Lead & Senior Physics Mentor"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Hardware Specs, BOM & Photo */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="space-y-1.5">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Hardware & Prototype Specifications
              </label>
              <textarea
                rows={2}
                value={prototypeSpecs}
                onChange={(e) => setPrototypeSpecs(e.target.value)}
                placeholder="Microcontroller, sensors, RF band, power ratings, weight..."
                className="w-full px-4 py-3 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
              />
            </div>

            {/* Bill of Materials Builder */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono font-semibold text-white">
                  Bill of Materials (BOM) — Component Sourcing ({bomItems.length} items)
                </label>
                <button
                  type="button"
                  onClick={handleAddBomItem}
                  className="px-3 py-1 rounded-lg text-xs font-mono bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] text-vedic-gold flex items-center gap-1 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Component</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {bomItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-obsidian-card border border-white/[0.06] grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-center"
                  >
                    <div className="sm:col-span-2">
                      <input
                        type="text"
                        value={item.item}
                        onChange={(e) => handleUpdateBomItem(idx, 'item', e.target.value)}
                        placeholder="Component Name (e.g. LoRa SX1262)"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        value={item.cost}
                        onChange={(e) => handleUpdateBomItem(idx, 'cost', e.target.value)}
                        placeholder="Cost (e.g. ₹550)"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-vedic-amber focus:outline-none focus:border-vedic-gold"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={item.purpose}
                        onChange={(e) => handleUpdateBomItem(idx, 'purpose', e.target.value)}
                        placeholder="Technical Purpose"
                        className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveBomItem(idx)}
                        className="p-2 text-titanium-muted hover:text-rose-400 transition-colors"
                        title="Remove component"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Prototype Photo URL & Selector */}
            <div className="space-y-3 pt-2 border-t border-white/[0.06]">
              <label className="text-xs font-mono font-semibold text-titanium-secondary">
                Prototype Image URL / Photo Preset
              </label>
              <input
                type="text"
                value={prototypeImageUrl}
                onChange={(e) => setPrototypeImageUrl(e.target.value)}
                placeholder="/images/sic-anveshan.jpg or custom HTTPS URL"
                className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
              />

              <div className="space-y-1.5">
                <span className="text-[10px] font-mono text-titanium-muted">
                  Quick Preset Imagery:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {PRESET_PROTOTYPE_PHOTOS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setPrototypeImageUrl(preset.url)}
                      className={`p-2 rounded-lg text-left text-[11px] font-mono border transition-colors ${
                        prototypeImageUrl === preset.url
                          ? 'bg-vedic-gold/15 text-vedic-gold border-vedic-gold/50 font-bold'
                          : 'bg-obsidian-card text-titanium-muted border-white/[0.06] hover:text-white'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: Final Review & Live Wall Preview */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-obsidian-card border border-vedic-gold/30 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-vedic-gold" />
                <div>
                  <div className="text-xs font-mono font-bold text-white">
                    Live Master Wall Simulation
                  </div>
                  <div className="text-[11px] text-titanium-muted">
                    This is an exact preview of how your invention card will render on the Consortium Master Innovation Wall.
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-vedic-gold/10 text-vedic-gold text-[10px] font-mono font-bold border border-vedic-gold/30">
                Audited Rendering
              </span>
            </div>

            {/* Simulated Project Card */}
            <div className="p-6 rounded-2xl bg-obsidian-surface border border-white/[0.1] shadow-2xl space-y-4 hover:border-vedic-gold/50 transition-all max-w-xl mx-auto">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="px-2 py-0.5 rounded-full bg-vedic-gold/10 text-vedic-gold border border-vedic-gold/30 font-bold">
                  {cell} · {stage}
                </span>
                <span className="text-titanium-muted">{CAMPUS_BRIEFS[campusId]?.shortCode}</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-white leading-snug">
                  {title || 'Untitled Innovation Project'}
                </h3>
                <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
                  {summary || 'No summary provided yet.'}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {tagsInput.split(',').slice(0, 4).map((t, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded bg-obsidian-card border border-white/[0.08] text-[10px] font-mono text-titanium-muted"
                  >
                    #{t.trim()}
                  </span>
                ))}
              </div>

              <div className="pt-3 border-t border-white/[0.06] text-xs font-mono text-titanium-muted flex justify-between items-center">
                <span>Inventors: {inventors.map((inv) => inv.name).join(', ')}</span>
                <span className="text-vedic-amber font-bold">{metrics}</span>
              </div>
            </div>

            {/* Submission Actions */}
            <div className="pt-6 border-t border-white/[0.08] space-y-3">
              <div className="text-xs font-mono text-titanium-muted text-center">
                Submitting as: <strong className="text-white">{actor.name}</strong> ({actor.role})
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleSubmit('Draft')}
                  className="px-5 py-2.5 rounded-xl bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] text-xs font-mono text-titanium-secondary hover:text-white transition-colors"
                >
                  Save as Workspace Draft
                </button>

                <button
                  type="button"
                  disabled={isSubmitting}
                  onClick={() => handleSubmit('Pending Review')}
                  className="px-6 py-2.5 rounded-xl bg-amber-400 text-black font-mono text-xs font-bold hover:bg-amber-300 transition-colors shadow-lg flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit for Coordinator / Dean Review</span>
                </button>

                {actor.role === 'Apex Admin' && (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleSubmit('Approved')}
                    className="px-6 py-2.5 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-colors shadow-xl flex items-center gap-2"
                  >
                    <ShieldCheck className="w-4 h-4 text-black" />
                    <span>Ratify & Publish Immediately (Dean Seal)</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Wizard Step Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-white/[0.06]">
          <button
            type="button"
            disabled={currentStep === 1}
            onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
            className="px-4 py-2 rounded-xl bg-obsidian-card border border-white/[0.08] text-xs font-mono text-titanium-secondary hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          {currentStep < 5 && (
            <button
              type="button"
              onClick={() => setCurrentStep((prev) => Math.min(5, prev + 1))}
              className="px-5 py-2 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-colors flex items-center gap-1.5"
            >
              <span>Next: Step {currentStep + 1}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
