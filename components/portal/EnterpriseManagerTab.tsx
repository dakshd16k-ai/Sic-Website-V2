'use client';

import React, { useState, useEffect } from 'react';
import {
  Briefcase,
  Users,
  Award,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Save,
  Building2,
  ShieldCheck,
  TrendingUp,
  Tag,
} from 'lucide-react';
import { PortalActor } from '../../lib/types/portal';
import { CanonicalCampusSlug, CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS } from '../../lib/slugs';
import { CampusEnterprise, EnterpriseProduct, StudentLeader } from '../../lib/types';
import { CAMPUSES_DATA } from '../../lib/db/seed';
import { updateEnterpriseAction } from '../../app/portal/actions';

interface EnterpriseManagerTabProps {
  actor: PortalActor;
  enterprises: Partial<Record<CanonicalCampusSlug, CampusEnterprise>>;
  onEnterpriseUpdated: (enterprise: CampusEnterprise) => void;
}

function resolveEnterprise(
  slug: CanonicalCampusSlug,
  storeEnterprises: Partial<Record<CanonicalCampusSlug, CampusEnterprise>>
): CampusEnterprise {
  if (storeEnterprises[slug]) {
    return storeEnterprises[slug]!;
  }
  const match = CAMPUSES_DATA.find((c) => c.canonicalSlug === slug);
  if (!match) {
    throw new Error(`Campus ${slug} not found`);
  }
  return match.enterprise;
}

export default function EnterpriseManagerTab({
  actor,
  enterprises,
  onEnterpriseUpdated,
}: EnterpriseManagerTabProps) {
  const [selectedCampus, setSelectedCampus] = useState<CanonicalCampusSlug>(
    (actor.campusId && actor.campusId !== 'all') ? (actor.campusId as CanonicalCampusSlug) : 'manik-bagh'
  );

  const [enterprise, setEnterprise] = useState<CampusEnterprise>(() =>
    resolveEnterprise(selectedCampus, enterprises)
  );

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync when selected campus changes or actor changes
  useEffect(() => {
    if (actor.campusId && actor.campusId !== 'all') {
      setSelectedCampus(actor.campusId as CanonicalCampusSlug);
    }
  }, [actor]);

  useEffect(() => {
    try {
      const data = resolveEnterprise(selectedCampus, enterprises);
      setEnterprise(data);
      setSaveSuccess(false);
      setErrorMessage(null);
    } catch (err) {
      console.error(err);
    }
  }, [selectedCampus, enterprises]);

  const isReadOnly = actor.role === 'Student Cell Lead';

  // Product Handlers
  const handleAddProduct = () => {
    const newProd: EnterpriseProduct = {
      id: `prod-${Date.now()}`,
      name: '',
      category: 'Software / Edge',
      description: '',
      priceOrStage: '₹999 / Commercial Kit',
      impactMetric: 'Pilot Deployment',
      badge: 'New Innovation',
    };
    setEnterprise({
      ...enterprise,
      products: [...enterprise.products, newProd],
    });
  };

  const handleRemoveProduct = (index: number) => {
    if (enterprise.products.length <= 1) return;
    setEnterprise({
      ...enterprise,
      products: enterprise.products.filter((_, i) => i !== index),
    });
  };

  const handleUpdateProduct = (index: number, field: keyof EnterpriseProduct, value: string) => {
    const updated = [...enterprise.products];
    updated[index] = { ...updated[index], [field]: value };
    setEnterprise({ ...enterprise, products: updated });
  };

  // Executive Team Handlers
  const handleAddExecutive = () => {
    const newExec: StudentLeader = {
      name: '',
      role: 'Co-Founder & Tech Lead',
      grade: 'Grade 11',
    };
    setEnterprise({
      ...enterprise,
      executiveTeam: [...enterprise.executiveTeam, newExec],
    });
  };

  const handleRemoveExecutive = (index: number) => {
    if (enterprise.executiveTeam.length <= 1) return;
    setEnterprise({
      ...enterprise,
      executiveTeam: enterprise.executiveTeam.filter((_, i) => i !== index),
    });
  };

  const handleUpdateExecutive = (index: number, field: keyof StudentLeader, value: string) => {
    const updated = [...enterprise.executiveTeam];
    updated[index] = { ...updated[index], [field]: value };
    setEnterprise({ ...enterprise, executiveTeam: updated });
  };

  const handleSave = async () => {
    if (isReadOnly) return;
    setIsSaving(true);
    setErrorMessage(null);
    setSaveSuccess(false);

    const payload = {
      campusId: selectedCampus,
      companyName: enterprise.companyName,
      brandTagline: enterprise.brandTagline,
      philosophy: enterprise.philosophy,
      foundingYear: enterprise.foundingYear,
      status: enterprise.status,
      accentTheme: enterprise.accentTheme,
      executiveTeam: enterprise.executiveTeam,
      products: enterprise.products,
      metrics: enterprise.metrics,
    };

    const res = await updateEnterpriseAction(payload, actor);
    setIsSaving(false);

    if (res.success) {
      setSaveSuccess(true);
      onEnterpriseUpdated(res.enterprise);
    } else {
      setErrorMessage(res.error);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header & Campus Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-obsidian-surface border border-white/[0.08]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-vedic-gold">
            <Briefcase className="w-4 h-4 text-vedic-amber" />
            <span>Autonomous Campus Enterprise Governance</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">
            {enterprise.companyName}
          </h2>
          <p className="text-xs text-titanium-muted font-mono">
            Commercial Incubator for {CAMPUS_BRIEFS[selectedCampus]?.displayName}
          </p>
        </div>

        {/* Campus Switcher for Dean */}
        <div className="space-y-1">
          <label className="text-[10px] font-mono font-semibold text-titanium-muted uppercase">
            Select Campus Venture:
          </label>
          <select
            disabled={actor.role !== 'Apex Admin'}
            value={selectedCampus}
            onChange={(e) => setSelectedCampus(e.target.value as CanonicalCampusSlug)}
            className="px-4 py-2 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
          >
            {CANONICAL_CAMPUS_SLUGS.map((slug) => (
              <option key={slug} value={slug}>
                {CAMPUS_BRIEFS[slug]?.displayName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Read-Only Warning for Student Leads */}
      {isReadOnly && (
        <div className="p-4 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-mono flex items-center gap-3">
          <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            Read-Only Access: Campus enterprise profiles may only be edited and saved by Campus Faculty Coordinators or the Universal Dean.
          </span>
        </div>
      )}

      {/* Success Notification */}
      {saveSuccess && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-3">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Enterprise profile for &ldquo;{enterprise.companyName}&rdquo; successfully updated and revalidated across public campus sub-portals!
          </span>
        </div>
      )}

      {/* Error Alert */}
      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Company Identity Fields */}
      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider border-b border-white/[0.06] pb-3">
          1. Company Identity & Mission
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Company Name *</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.companyName}
              onChange={(e) => setEnterprise({ ...enterprise, companyName: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Brand Tagline *</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.brandTagline}
              onChange={(e) => setEnterprise({ ...enterprise, brandTagline: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-mono text-titanium-secondary">
            Enterprise Philosophy & Commercial Mission *
          </label>
          <textarea
            rows={3}
            disabled={isReadOnly}
            value={enterprise.philosophy}
            onChange={(e) => setEnterprise({ ...enterprise, philosophy: e.target.value })}
            className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60 leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Founding Year</label>
            <input
              type="number"
              disabled={isReadOnly}
              value={enterprise.foundingYear}
              onChange={(e) =>
                setEnterprise({ ...enterprise, foundingYear: parseInt(e.target.value) || 2024 })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Incubation Status</label>
            <select
              disabled={isReadOnly}
              value={enterprise.status}
              onChange={(e) =>
                setEnterprise({ ...enterprise, status: e.target.value as any })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            >
              <option value="Active">Active Commercial</option>
              <option value="Incubating">Incubating / Pilot</option>
              <option value="Scaling">Scaling Consortium-wide</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Theme Accent</label>
            <select
              disabled={isReadOnly}
              value={enterprise.accentTheme}
              onChange={(e) =>
                setEnterprise({ ...enterprise, accentTheme: e.target.value as any })
              }
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            >
              <option value="indigo">Indigo (Deep Tech)</option>
              <option value="amber">Amber (Vedic Hardware)</option>
              <option value="emerald">Emerald (BioTech & Eco)</option>
              <option value="gold">Gold (Apex Prestige)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Commercial Products Lineup */}
      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider">
            2. Commercial & Prototype Lineup ({enterprise.products.length})
          </div>
          {!isReadOnly && (
            <button
              type="button"
              onClick={handleAddProduct}
              className="px-3 py-1.5 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-vedic-gold hover:text-white flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          )}
        </div>

        <div className="space-y-4">
          {enterprise.products.map((prod, idx) => (
            <div
              key={prod.id || idx}
              className="p-5 rounded-2xl bg-obsidian-card border border-white/[0.06] space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono text-vedic-gold font-bold">
                  Product #{idx + 1}
                </span>
                {!isReadOnly && enterprise.products.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveProduct(idx)}
                    className="text-titanium-muted hover:text-rose-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] font-mono text-titanium-muted">Product Title</label>
                  <input
                    type="text"
                    disabled={isReadOnly}
                    value={prod.name}
                    onChange={(e) => handleUpdateProduct(idx, 'name', e.target.value)}
                    placeholder="e.g. CodePulse Real-time Telemetry Kit"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-bold text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-titanium-muted">Category</label>
                  <input
                    type="text"
                    disabled={isReadOnly}
                    value={prod.category}
                    onChange={(e) => handleUpdateProduct(idx, 'category', e.target.value)}
                    placeholder="e.g. EdTech / Developer Tools"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-titanium-muted">Description</label>
                <textarea
                  rows={2}
                  disabled={isReadOnly}
                  value={prod.description}
                  onChange={(e) => handleUpdateProduct(idx, 'description', e.target.value)}
                  placeholder="Technical description of commercial value..."
                  className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-titanium-muted">Price / Stage</label>
                  <input
                    type="text"
                    disabled={isReadOnly}
                    value={prod.priceOrStage}
                    onChange={(e) => handleUpdateProduct(idx, 'priceOrStage', e.target.value)}
                    placeholder="e.g. ₹1,499 / Hardware Kit"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-vedic-amber focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-titanium-muted">Impact Metric</label>
                  <input
                    type="text"
                    disabled={isReadOnly}
                    value={prod.impactMetric}
                    onChange={(e) => handleUpdateProduct(idx, 'impactMetric', e.target.value)}
                    placeholder="e.g. 150+ units deployed"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-titanium-muted">Badge Label</label>
                  <input
                    type="text"
                    disabled={isReadOnly}
                    value={prod.badge || ''}
                    onChange={(e) => handleUpdateProduct(idx, 'badge', e.target.value)}
                    placeholder="e.g. Flagship Product"
                    className="w-full px-3 py-2 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Executive Team */}
      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
          <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider">
            3. Student Executive Board ({enterprise.executiveTeam.length})
          </div>
          {!isReadOnly && (
            <button
              type="button"
              onClick={handleAddExecutive}
              className="px-3 py-1.5 rounded-lg bg-obsidian-card border border-white/[0.1] text-xs font-mono text-vedic-gold hover:text-white flex items-center gap-1 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Executive</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {enterprise.executiveTeam.map((exec, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-obsidian-card border border-white/[0.06] space-y-2 relative"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-titanium-muted">Officer #{idx + 1}</span>
                {!isReadOnly && enterprise.executiveTeam.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveExecutive(idx)}
                    className="text-titanium-muted hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <input
                type="text"
                disabled={isReadOnly}
                value={exec.name}
                onChange={(e) => handleUpdateExecutive(idx, 'name', e.target.value)}
                placeholder="Student Name"
                className="w-full px-3 py-1.5 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-bold text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
              />
              <input
                type="text"
                disabled={isReadOnly}
                value={exec.role}
                onChange={(e) => handleUpdateExecutive(idx, 'role', e.target.value)}
                placeholder="Role (e.g. Chief Executive Officer)"
                className="w-full px-3 py-1.5 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-vedic-gold focus:outline-none focus:border-vedic-gold disabled:opacity-60"
              />
              <input
                type="text"
                disabled={isReadOnly}
                value={exec.grade || ''}
                onChange={(e) => handleUpdateExecutive(idx, 'grade', e.target.value)}
                placeholder="Grade (e.g. Grade 12-A)"
                className="w-full px-3 py-1.5 rounded-lg bg-obsidian-surface border border-white/[0.08] text-xs font-mono text-titanium-muted focus:outline-none focus:border-vedic-gold disabled:opacity-60"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Venture Metrics & Save */}
      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        <div className="text-xs font-mono font-semibold text-vedic-gold uppercase tracking-wider border-b border-white/[0.06] pb-3">
          4. Audited Venture Metrics
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-mono text-titanium-muted">Units / Orders</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.metrics.unitsOrOrders || ''}
              onChange={(e) =>
                setEnterprise({
                  ...enterprise,
                  metrics: { ...enterprise.metrics, unitsOrOrders: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-titanium-muted">Beneficiaries / Reach</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.metrics.beneficiariesOrReach}
              onChange={(e) =>
                setEnterprise({
                  ...enterprise,
                  metrics: { ...enterprise.metrics, beneficiariesOrReach: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-titanium-muted">Sustainability Score</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.metrics.sustainabilityScore}
              onChange={(e) =>
                setEnterprise({
                  ...enterprise,
                  metrics: { ...enterprise.metrics, sustainabilityScore: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.08] text-xs font-mono text-emerald-400 focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-mono text-titanium-muted">Audited Stage</label>
            <input
              type="text"
              disabled={isReadOnly}
              value={enterprise.metrics.incubationStage}
              onChange={(e) =>
                setEnterprise({
                  ...enterprise,
                  metrics: { ...enterprise.metrics, incubationStage: e.target.value },
                })
              }
              className="w-full px-3 py-2 rounded-lg bg-obsidian-card border border-white/[0.08] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            />
          </div>
        </div>

        {/* Action Button */}
        {!isReadOnly && (
          <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
            <span className="text-[11px] font-mono text-titanium-muted">
              Ratified under Dean SIC Mr. Vishal Sanwatsar
            </span>
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="px-6 py-2.5 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'Saving Enterprise...' : 'Save Enterprise Profile'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
