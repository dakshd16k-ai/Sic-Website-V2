'use client';

import React, { useState } from 'react';
import {
  Cpu,
  TrendingUp,
  Leaf,
  Layers,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Sliders,
  RotateCcw,
  ShieldCheck,
  Zap,
  Activity,
  Globe,
  Compass,
  Building2,
} from 'lucide-react';
import Link from 'next/link';

interface Scenario {
  id: string;
  name: string;
  campusName: string;
  campusShort: string;
  shortCode: string;
  enterpriseName: string;
  projectSlug: string;
  iksRoot: string;
  domain: string;
  stage1: {
    title: string;
    description: string;
    sliderLabel: string;
    baseMetricValue: number;
    metricUnit: string;
    frictionIndex: number;
    targetSdg: string;
    computeTelemetry: (value: number) => string;
  };
  stage2: {
    title: string;
    specs: string;
    bomUnitCost: number;
    commercialUnitCost: number;
    labClearance: string;
    fabProcess: string;
  };
  stage3: {
    title: string;
    company: string;
    revenueModel: string;
    circularityScore: string;
    deanReview: string;
  };
}

const SCENARIOS: Scenario[] = [
  {
    id: 'manik-bagh-biocomposite',
    name: 'MycoVibe Bio-Acoustic Circular Composites',
    campusName: 'Choithram School, Manik Bagh',
    campusShort: 'Manik Bagh',
    shortCode: 'MB',
    enterpriseName: 'EcoVibe Studios',
    projectSlug: 'mycovibe-circular-acoustic-composites',
    iksRoot: 'पञ्चमहाभूत (Panchamahabhuta) · Zero Synthetic Residue',
    domain: 'Circular Materials & Bio-Acoustics',
    stage1: {
      title: 'बीज (Bīja) — Agro-Waste Biomass Valorization',
      description:
        'Over 14 tons of stubble and agricultural husk burned seasonally in Malwa belt, while school labs rely on non-recyclable fiberglass sound baffling.',
      sliderLabel: 'Malwa Seasonal Agro-Stubble Burn Index',
      baseMetricValue: 14.2,
      metricUnit: 'Tons/month',
      frictionIndex: 79,
      targetSdg: 'SDG 11 (Sustainable Cities) & SDG 13 (Climate Action)',
      computeTelemetry: (v: number) =>
        `Simulated Agro-Stubble Discard: ${(14.2 * (v / 70)).toFixed(1)} T · Acoustic Deficit: -${(18 * (v / 70)).toFixed(0)} dB · Friction Index: ${Math.min(99, Math.round(79 * (v / 70)))}/100`,
    },
    stage2: {
      title: 'रूप (Rūpa) — Mycological Substrate Engineering',
      specs: 'Pleurotus ostreatus mycelium + Wheat straw matrix + Cold-pressed mold',
      bomUnitCost: 220,
      commercialUnitCost: 2400,
      labClearance: 'Choithram Biology & Material Testing Bench Cleared',
      fabProcess: 'Controlled Humidity Incubation (14 days) + Thermo-Baking',
    },
    stage3: {
      title: 'फल (Phala) — Student Enterprise Commercialization',
      company: 'EcoVibe Studios (Autonomous Student Enterprise)',
      revenueModel: 'Supplied 120 acoustic panels for campus auditorium & podcast labs.',
      circularityScore: '100% Home-Compostable in 45 Days',
      deanReview: 'Audited by Dean Mr. Vishal Sanwatsar under Good Earth Cell Charter.',
    },
  },
  {
    id: 'north-campus-agritech',
    name: 'LoRa AgriSense Subsurface Probe',
    campusName: 'Choithram School, North Campus (Nipania)',
    campusShort: 'North Campus',
    shortCode: 'NC',
    enterpriseName: 'Nipania RoboTech Labs',
    projectSlug: 'agrisense-iot-subsurface-telemetry',
    iksRoot: 'वृक्षायुर्वेद (Vrikshayurveda) · Deep Soil Hydration',
    domain: 'Agritech & Precision LoRa Telemetry',
    stage1: {
      title: 'बीज (Bīja) — Malwa Black Cotton Soil Moisture Friction',
      description:
        'Indore & Malwa black cotton soils undergo severe capillary cracking, causing 42% micro-irrigation water runoff before root uptake.',
      sliderLabel: 'Black Cotton Soil Capillary Stress Level',
      baseMetricValue: 42.4,
      metricUnit: '% Runoff',
      frictionIndex: 84,
      targetSdg: 'SDG 6 (Clean Water) & SDG 12 (Responsible Consumption)',
      computeTelemetry: (v: number) =>
        `Runoff Loss: ${(42.4 * (v / 70)).toFixed(1)}% · Field Sensing Latency: ${(3.8 * (v / 70)).toFixed(1)} hrs · Friction Index: ${Math.min(99, Math.round(84 * (v / 70)))}/100`,
    },
    stage2: {
      title: 'रूप (Rūpa) — Atal Tinkering Lab Hardware Prototyping',
      specs: 'Capacitive Subsurface array + 868MHz LoRaWAN + Solar Harvest MPPT',
      bomUnitCost: 1480,
      commercialUnitCost: 11500,
      labClearance: 'ATL Lab #MP-IND-01 Certified · 0-error bench run',
      fabProcess: 'PCB Milling + SLA Resin Enclosure + Firmware v2.1',
    },
    stage3: {
      title: 'फल (Phala) — Enterprise Incubation & Commercial Market',
      company: 'Nipania RoboTech Labs (Autonomous Student Enterprise)',
      revenueModel: 'Field sensor packs deployed across 18 peri-urban farms in Indore.',
      circularityScore: '96.2% Recyclable Enclosure',
      deanReview: 'Endorsed by Dean Mr. Vishal Sanwatsar for InnoVerse 2026 Grand Jury.',
    },
  },
  {
    id: 'ci-sensory-inclusive',
    name: 'SensoryBloom Audio-Tactile Learning Matrix',
    campusName: 'Choithram International',
    campusShort: 'Choithram Intl',
    shortCode: 'CI',
    enterpriseName: 'Verdant Horizon International',
    projectSlug: 'sensorybloom-tactile-learning-matrix',
    iksRoot: 'सर्वजन समवेष (Sarvajana Samāveśa) · Universal Sensory Access',
    domain: 'Assistive EdTech & Haptic Computing',
    stage1: {
      title: 'बीज (Bīja) — Sensory Barrier in Visual Geometry Pedagogy',
      description:
        'Visually impaired learners face severe tactile disorientation with 2D paper diagrams when learning Cartesian trigonometry and topological coordinate systems.',
      sliderLabel: 'Tactile Coordinate Disorientation Threshold',
      baseMetricValue: 91,
      metricUnit: '% Disorientation',
      frictionIndex: 88,
      targetSdg: 'SDG 4 (Quality Education) & SDG 10 (Reduced Inequalities)',
      computeTelemetry: (v: number) =>
        `Tactile Disorientation: ${(91 * (v / 70)).toFixed(1)}% · Comprehension Lag: ${(4.2 * (v / 70)).toFixed(1)}x · Friction Index: ${Math.min(99, Math.round(88 * (v / 70)))}/100`,
    },
    stage2: {
      title: 'रूप (Rūpa) — Dynamic Solenoid Tactile Refresh Matrix',
      specs: '64-point active solenoid tactile grid + Magnetic hall-effect audio feedback',
      bomUnitCost: 3200,
      commercialUnitCost: 48000,
      labClearance: 'Choithram International FabLab & CAS Council Cleared',
      fabProcess: 'Laser-Cut Acrylic Casing + Arduino Mega Micro-solenoid Driver',
    },
    stage3: {
      title: 'फल (Phala) — Global Inclusive Enterprise Delivery',
      company: 'Verdant Horizon International (Autonomous Student Enterprise)',
      revenueModel: 'Piloted across 3 special-needs inclusive classrooms in Indore.',
      circularityScore: '92% Modular Replaceable Solenoids',
      deanReview: 'Conferred Apex Innovation Commendation by Dean Mr. Vishal Sanwatsar.',
    },
  },
  {
    id: 'tks-rajwada-upcycle',
    name: 'Rajwada Heritage Handloom Laptop Armour',
    campusName: 'Tirathbai Kalachand School',
    campusShort: 'Tirathbai Kalachand',
    shortCode: 'TK',
    enterpriseName: 'KalaChand Spark Crafts',
    projectSlug: 'kalachand-textile-sleeve-circular',
    iksRoot: 'हस्तशिल्प पुनर्जीवन (Hastashilpa) · Malwa Textile Stewardship',
    domain: 'Sustainable Heritage & Circular Upcycling',
    stage1: {
      title: 'बीज (Bīja) — Malwa Textile Scraps Landfill Diversion',
      description:
        'Post-production Chanderi and Maheshwari handloom off-cuts discarded in Indore textile markets despite extreme tensile strength and thermal insulation properties.',
      sliderLabel: 'Indore Textile Market Waste Pressure Index',
      baseMetricValue: 220,
      metricUnit: 'kg/week',
      frictionIndex: 76,
      targetSdg: 'SDG 8 (Decent Work) & SDG 12 (Responsible Consumption)',
      computeTelemetry: (v: number) =>
        `Landfill Textile Discard: ${Math.round(220 * (v / 70))} kg/wk · Landfill Infiltration: ${(1.2 * (v / 70)).toFixed(1)} T/yr · Friction Index: ${Math.min(99, Math.round(76 * (v / 70)))}/100`,
    },
    stage2: {
      title: 'रूप (Rūpa) — Multi-Layer High-Impact Protective Core',
      specs: 'Triple-layer quilted Maheshwari weave + Upcycled EVA foam + Water-repellent wax',
      bomUnitCost: 280,
      commercialUnitCost: 1850,
      labClearance: 'Tirathbai Vocational Craft Lab & Drop-Impact Test 1.5m Cleared',
      fabProcess: 'Precision Die Cutting + Heavy-Duty Stitching + Wax Impregnation',
    },
    stage3: {
      title: 'फल (Phala) — Grassroots Student Cooperative Enterprise',
      company: 'KalaChand Spark Crafts (Autonomous Student Enterprise)',
      revenueModel: 'Over 480 sleeves crafted and sold to consortium faculty and students.',
      circularityScore: '98.5% Natural Fiber Upcycled',
      deanReview: 'Certified for Consortium Store and E-Summit Showcase by Dean Vishal Sanwatsar.',
    },
  },
];

export default function HeroMicroStage() {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(0);
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [tuningParameter, setTuningParameter] = useState(70);
  const [prototypeBatchSize, setPrototypeBatchSize] = useState(12);
  const [simulationVolume, setSimulationVolume] = useState(250);

  const scenario = SCENARIOS[selectedScenarioIndex];

  // Calculated Step 2 Prototyping Telemetry
  const batchBomCost = scenario.stage2.bomUnitCost * prototypeBatchSize;
  const batchCommercialCost = scenario.stage2.commercialUnitCost * prototypeBatchSize;
  const batchSavings = batchCommercialCost - batchBomCost;
  const frugalMultiplier = (
    scenario.stage2.commercialUnitCost / scenario.stage2.bomUnitCost
  ).toFixed(1);

  // Calculated Step 3 Commercial Venture Telemetry
  const enterpriseSavings =
    (scenario.stage2.commercialUnitCost - scenario.stage2.bomUnitCost) * simulationVolume;
  const grossVentureValue = Math.round(scenario.stage2.bomUnitCost * 1.35 * simulationVolume);
  const studentMarginReinvested = Math.round(scenario.stage2.bomUnitCost * 0.35 * simulationVolume);

  return (
    <div className="w-full rounded-2xl sm:rounded-3xl bg-obsidian-surface/90 border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.85)] p-4 sm:p-7 space-y-6">
      {/* ═══ APPARATUS HEADER / CONTROL PLANE ═══ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/[0.06]">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-[10px] font-mono tracking-wider uppercase text-vedic-amber">
            <span className="w-2 h-2 rounded-full bg-vedic-amber animate-pulse"></span>
            <span>Interactive Innovation Apparatus · Indian Knowledge Systems (IKS)</span>
          </div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-white tracking-tight flex items-center gap-2">
            The Seed-to-Tree Micro-Stage
            <span className="text-xs font-mono font-normal text-titanium-muted hidden sm:inline">
              (बीज · रूप · फल)
            </span>
          </h2>
        </div>

        {/* Tactile Scenario Selector */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => {
                setSelectedScenarioIndex(idx);
                setActiveStep(1);
              }}
              className={`btn-tactile text-left px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap border ${
                selectedScenarioIndex === idx
                  ? 'bg-vedic-gold/15 text-vedic-light border-vedic-gold/40 shadow-sm'
                  : 'bg-obsidian-card text-titanium-secondary hover:text-white border-white/[0.05] hover:border-white/[0.12]'
              }`}
            >
              <span className="text-[10px] text-vedic-gold mr-1.5 font-bold">0{idx + 1}</span>
              <span className="hidden sm:inline">{sc.campusShort}</span>
              <span className="sm:hidden">{sc.shortCode}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ═══ 3-STEP PLAYABLE PROGRESSION BAR ═══ */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 p-1.5 rounded-xl bg-obsidian-card/80 border border-white/[0.06]">
        {/* Step 1: Bīja (Ideation) */}
        <button
          onClick={() => setActiveStep(1)}
          className={`btn-tactile flex flex-col sm:flex-row sm:items-center justify-between p-2.5 sm:p-3 rounded-lg border text-left transition-all ${
            activeStep === 1
              ? 'bg-[#0D0F17] border-cell-i/40 text-white shadow-lg'
              : 'border-transparent text-titanium-secondary hover:text-white hover:bg-white/[0.02]'
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold ${
                activeStep === 1 ? 'bg-cell-i text-white' : 'bg-obsidian-surface text-titanium-muted'
              }`}
            >
              १
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-cell-i-text">
                I-Cell Discovery
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate">बीज (Bīja)</div>
            </div>
          </div>
          <span className="hidden sm:inline text-[10px] font-mono text-titanium-muted">
            Ideation
          </span>
        </button>

        {/* Step 2: Rūpa (ATL Prototyping) */}
        <button
          onClick={() => setActiveStep(2)}
          className={`btn-tactile flex flex-col sm:flex-row sm:items-center justify-between p-2.5 sm:p-3 rounded-lg border text-left transition-all ${
            activeStep === 2
              ? 'bg-[#0D0F17] border-vedic-amber/40 text-white shadow-lg'
              : 'border-transparent text-titanium-secondary hover:text-white hover:bg-white/[0.02]'
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold ${
                activeStep === 2 ? 'bg-vedic-amber text-black' : 'bg-obsidian-surface text-titanium-muted'
              }`}
            >
              २
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-vedic-amber">
                ATL Engineering
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate">रूप (Rūpa)</div>
            </div>
          </div>
          <span className="hidden sm:inline text-[10px] font-mono text-titanium-muted">
            Prototype
          </span>
        </button>

        {/* Step 3: Phala (Enterprise / E-Cell) */}
        <button
          onClick={() => setActiveStep(3)}
          className={`btn-tactile flex flex-col sm:flex-row sm:items-center justify-between p-2.5 sm:p-3 rounded-lg border text-left transition-all ${
            activeStep === 3
              ? 'bg-[#0D0F17] border-cell-earth/40 text-white shadow-lg'
              : 'border-transparent text-titanium-secondary hover:text-white hover:bg-white/[0.02]'
          }`}
        >
          <div className="flex items-center gap-2">
            <div
              className={`w-6 h-6 rounded flex items-center justify-center font-mono text-xs font-bold ${
                activeStep === 3 ? 'bg-cell-earth text-black' : 'bg-obsidian-surface text-titanium-muted'
              }`}
            >
              ३
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-cell-earth-text">
                E-Cell Venture
              </div>
              <div className="text-xs sm:text-sm font-semibold truncate">फल (Phala)</div>
            </div>
          </div>
          <span className="hidden sm:inline text-[10px] font-mono text-titanium-muted">
            Enterprise
          </span>
        </button>
      </div>

      {/* ═══ TACTILE PLAYABLE WORKBENCH ═══ */}
      <div className="rounded-2xl bg-obsidian-card border border-white/[0.07] p-5 sm:p-6 space-y-6">
        {/* Scenario Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs border-b border-white/[0.05] pb-4">
          <div className="flex items-center gap-2">
            <span className="telemetry-tag text-vedic-gold">
              {scenario.campusName}
            </span>
            <span className="text-titanium-muted">|</span>
            <span className="text-titanium-secondary font-medium">
              Enterprise: <strong className="text-white">{scenario.enterpriseName}</strong>
            </span>
          </div>
          <div className="font-mono text-[11px] text-vedic-light">
            IKS Root: {scenario.iksRoot}
          </div>
        </div>

        {/* ═══ STEP 1: BĪJA (IDEATION & DISCOVERY) ═══ */}
        {activeStep === 1 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cell-i-text uppercase tracking-wider">
                  Phase 01 · Problem Architecture & Root Invariant
                </span>
                <span className="telemetry-tag text-titanium-primary">
                  {scenario.domain}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {scenario.stage1.title}
              </h3>
              <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed max-w-3xl">
                {scenario.stage1.description}
              </p>
            </div>

            {/* Interactive Telemetry Sliders */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-titanium-muted">{scenario.stage1.sliderLabel}:</span>
                  <span className="text-vedic-amber font-bold">{tuningParameter}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={tuningParameter}
                  onChange={(e) => setTuningParameter(Number(e.target.value))}
                  className="w-full accent-amber-500 cursor-pointer h-1.5 bg-obsidian-hover rounded-lg"
                />
                <div className="text-[11px] font-mono text-titanium-secondary bg-obsidian-raised p-2 rounded-lg border border-white/[0.04] flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-vedic-amber shrink-0" />
                  <span>Live Telemetry: {scenario.stage1.computeTelemetry(tuningParameter)}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] flex flex-col justify-between space-y-2">
                <div className="text-[10px] font-mono text-titanium-muted uppercase">
                  UN SDG Compliance & I-Cell Routing
                </div>
                <div className="text-xs font-semibold text-white">
                  {scenario.stage1.targetSdg}
                </div>
                <div className="text-[11px] text-cell-i-text font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cell-i-text shrink-0" />
                  Hypothesis Authenticated by Choithram I-Cell Innovation Council
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="text-[11px] font-mono text-titanium-muted">
                Status: Problem Authenticated · Ready for ATL Rapid Prototyping
              </div>
              <button
                onClick={() => setActiveStep(2)}
                className="btn-tactile px-4 py-2 rounded-lg bg-cell-i hover:bg-indigo-500 text-xs font-mono font-semibold text-white flex items-center gap-2"
              >
                <span>Engage ATL Lab (रूप)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ═══ STEP 2: RŪPA (PROTOTYPING & ATL BENCH) ═══ */}
        {activeStep === 2 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-vedic-amber uppercase tracking-wider">
                  Phase 02 · Atal Tinkering Lab Hardware CAD & Bench
                </span>
                <span className="telemetry-tag text-vedic-light">
                  {scenario.stage2.labClearance}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {scenario.stage2.title}
              </h3>
              <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed">
                Fabrication Process: <strong className="text-white">{scenario.stage2.fabProcess}</strong>
              </p>
            </div>

            {/* Interactive Prototyping Batch Slider */}
            <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-titanium-muted">Simulate ATL Lab Prototyping Batch:</span>
                <span className="text-vedic-amber font-bold">{prototypeBatchSize} lab units</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                step="1"
                value={prototypeBatchSize}
                onChange={(e) => setPrototypeBatchSize(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer h-1.5 bg-obsidian-hover rounded-lg"
              />
              <div className="flex flex-wrap items-center justify-between text-[11px] font-mono text-titanium-muted pt-1">
                <span>Unit BOM: ₹{scenario.stage2.bomUnitCost.toLocaleString('en-IN')}</span>
                <span>Commercial Baseline: ₹{scenario.stage2.commercialUnitCost.toLocaleString('en-IN')}/unit</span>
                <span className="text-cell-earth font-bold">{frugalMultiplier}x Frugal Advantage</span>
              </div>
            </div>

            {/* Hardware Telemetry Spec Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-1.5">
                <div className="text-[10px] font-mono text-titanium-muted uppercase">
                  Engineered Hardware Specs
                </div>
                <div className="text-xs font-mono text-titanium-primary font-medium">
                  {scenario.stage2.specs}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-1.5">
                <div className="text-[10px] font-mono text-titanium-muted uppercase">
                  Batch Prototyping Cost vs Commercial
                </div>
                <div className="text-sm font-mono font-bold text-vedic-amber">
                  ₹{batchBomCost.toLocaleString('en-IN')}
                </div>
                <div className="text-[10px] text-titanium-muted">
                  vs ₹{batchCommercialCost.toLocaleString('en-IN')} (Direct Saving: ₹{batchSavings.toLocaleString('en-IN')})
                </div>
              </div>

              <div className="p-4 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-1.5">
                <div className="text-[10px] font-mono text-titanium-muted uppercase">
                  Institutional Lab Benchmark
                </div>
                <div className="text-xs font-mono text-cell-earth font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ATL #MP-IND-01 Cleared
                </div>
                <div className="text-[10px] text-titanium-muted">
                  Atal Innovation Mission Compliant
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setActiveStep(1)}
                className="text-xs font-mono text-titanium-muted hover:text-white"
              >
                ← Return to Problem Bīja
              </button>
              <button
                onClick={() => setActiveStep(3)}
                className="btn-tactile px-4 py-2 rounded-lg bg-vedic-amber hover:bg-amber-400 text-xs font-mono font-bold text-slate-950 flex items-center gap-2"
              >
                <span>Deploy to Student Enterprise (फल)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* ═══ STEP 3: PHALA (VENTURE & STUDENT ENTERPRISE) ═══ */}
        {activeStep === 3 && (
          <div className="space-y-6 animate-fadeIn">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cell-earth-text uppercase tracking-wider">
                  Phase 03 · Autonomous Student Enterprise & Market Delivery
                </span>
                <span className="telemetry-tag text-cell-earth">
                  {scenario.stage3.circularityScore}
                </span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                {scenario.stage3.title}
              </h3>
              <p className="text-xs sm:text-sm text-vedic-light font-medium">
                Venture: {scenario.stage3.company}
              </p>
              <p className="text-xs sm:text-sm text-titanium-secondary leading-relaxed">
                {scenario.stage3.revenueModel}
              </p>
            </div>

            {/* Interactive Market Run Simulator */}
            <div className="p-5 rounded-xl bg-obsidian-surface border border-white/[0.06] space-y-4">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-titanium-muted">Simulate Enterprise Production Run:</span>
                <span className="text-white font-bold">{simulationVolume} units</span>
              </div>
              <input
                type="range"
                min="50"
                max="1000"
                step="50"
                value={simulationVolume}
                onChange={(e) => setSimulationVolume(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-1.5 bg-obsidian-hover rounded-lg"
              />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-white/[0.05] text-xs font-mono">
                <div>
                  <span className="text-titanium-muted block text-[10px] uppercase">
                    Consortium Institutional Cost Savings:
                  </span>
                  <span className="text-base font-bold text-cell-earth">
                    ₹{enterpriseSavings.toLocaleString('en-IN')}
                  </span>
                </div>
                <div>
                  <span className="text-titanium-muted block text-[10px] uppercase">
                    Gross Venture Value Created:
                  </span>
                  <span className="text-base font-bold text-vedic-amber">
                    ₹{grossVentureValue.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[10px] text-titanium-muted block">
                    (₹{studentMarginReinvested.toLocaleString('en-IN')} to E-Cell Fund)
                  </span>
                </div>
                <div>
                  <span className="text-titanium-muted block text-[10px] uppercase">
                    Dean SIC Oversight:
                  </span>
                  <span className="text-titanium-secondary text-[11px] block mt-0.5">
                    {scenario.stage3.deanReview}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                onClick={() => setActiveStep(2)}
                className="text-xs font-mono text-titanium-muted hover:text-white"
              >
                ← Return to Prototype Rūpa
              </button>
              <Link
                href={`/wall?inspect=${scenario.projectSlug}`}
                className="btn-tactile px-4 py-2 rounded-lg bg-obsidian-hover hover:bg-obsidian-card border border-white/[0.1] hover:border-vedic-gold text-xs font-mono font-semibold text-white flex items-center gap-2"
              >
                <span>Inspect in Master Wall</span>
                <ArrowRight className="w-3.5 h-3.5 text-vedic-gold" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* ═══ APPARATUS FOOTER TELEMETRY ═══ */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-[10px] font-mono text-titanium-muted">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-vedic-gold" />
          <span>Constant Consortium Dean: Mr. Vishal Sanwatsar</span>
          <span className="text-white/[0.1]">/</span>
          <span>Universal SIC Governance</span>
        </div>
        <div>
          Tactile 0ms Visual Latency · Verified Live Prototype Ledgers
        </div>
      </div>
    </div>
  );
}
