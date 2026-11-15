'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Camera,
  Sparkles,
  Building2,
  Send,
  CheckCircle2,
  AlertTriangle,
  Eye,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { PortalActor, PortalGalleryMoment } from '../../lib/types/portal';
import { CANONICAL_CAMPUS_SLUGS, CAMPUS_BRIEFS, CanonicalCampusSlug } from '../../lib/slugs';
import { submitGalleryAction } from '../../app/portal/actions';

interface GalleryPublisherTabProps {
  actor: PortalActor;
  onMomentSubmitted: (moment: PortalGalleryMoment) => void;
}

const PRESET_GALLERY_IMAGES = [
  { label: 'Anveshan National Science Showcase', src: '/images/sic-anveshan.jpg' },
  { label: 'Regional CBSE STEM Arena', src: '/images/sic-cbse-science.jpg' },
  { label: 'Shakti Pumps Industrial Immersion', src: '/images/sic-shakti-pumps-visit.jpg' },
  { label: 'Good Earth Soil Sensor Deployment', src: '/images/sic-plantation-drive.jpg' },
  { label: 'IPR & Patent Filing Defense Clinic', src: '/images/sic-ipr-workshop.jpg' },
  { label: 'IB CAS & Design Sprint Discovery', src: '/images/sic-idea-generation.jpg' },
  { label: 'Upcycled Frugal Science Lab Rigs', src: '/images/sic-good-earth-plantation.jpg' },
];

export default function GalleryPublisherTab({ actor, onMomentSubmitted }: GalleryPublisherTabProps) {
  const [campusSlug, setCampusSlug] = useState<CanonicalCampusSlug>(
    (actor.campusId && actor.campusId !== 'all') ? (actor.campusId as CanonicalCampusSlug) : 'manik-bagh'
  );

  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [image, setImage] = useState('/images/sic-anveshan.jpg');
  const [date, setDate] = useState('Session 2025–26');
  const [studentFocus, setStudentFocus] = useState('ATL Prototyping & Edge Micro-Actuators');
  const [tagsInput, setTagsInput] = useState('ATL Lab, Hardware, Field Immersion, Robotics');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMoment, setSuccessMoment] = useState<PortalGalleryMoment | null>(null);

  useEffect(() => {
    if (actor.campusId && actor.campusId !== 'all') {
      setCampusSlug(actor.campusId as CanonicalCampusSlug);
    }
  }, [actor]);

  const handleSubmit = async (targetStatus: 'Approved' | 'Pending Review') => {
    setIsSubmitting(true);
    setErrorMessage(null);

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const payload = {
      campusSlug,
      title,
      caption,
      image,
      date,
      studentFocus,
      tags: tags.length > 0 ? tags : ['Prototyping'],
      status: targetStatus,
    };

    const res = await submitGalleryAction(payload, actor);
    setIsSubmitting(false);

    if (res.success) {
      setSuccessMoment(res.moment);
      onMomentSubmitted(res.moment);
    } else {
      setErrorMessage(res.error);
    }
  };

  if (successMoment) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-obsidian-surface border border-emerald-500/40 text-center max-w-xl mx-auto space-y-6 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            {successMoment.status === 'Approved' ? 'Published Live to Living Gallery' : 'Submitted for Review'}
          </span>
          <h2 className="text-2xl font-serif font-bold text-white">{successMoment.title}</h2>
          <p className="text-xs text-titanium-secondary font-sans leading-relaxed">
            {successMoment.status === 'Approved'
              ? 'This photographic moment has been published into the Living Lightbox archive of ' + CAMPUS_BRIEFS[successMoment.campusSlug]?.displayName + '.'
              : 'Your photographic submission has been routed to the campus faculty coordinator review queue.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSuccessMoment(null);
            setTitle('');
            setCaption('');
          }}
          className="px-5 py-2.5 rounded-xl bg-vedic-gold text-black font-mono text-xs font-bold hover:bg-vedic-light transition-colors"
        >
          Publish Another Moment
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-vedic-gold">
          <Camera className="w-4 h-4 text-emerald-400" />
          <span>Living Visual Archive Publisher</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
          Publish Prototyping & Research Moments
        </h2>
        <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
          Catalog high-fidelity moments of students testing hardware prototypes, conducting field research,
          and defending patents. Directly updates the interactive Cinema Lightbox gallery.
        </p>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono flex items-center gap-3">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="p-6 sm:p-8 rounded-3xl bg-obsidian-surface border border-white/[0.08] shadow-xl space-y-6">
        {/* Moment Title & Campus */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 sm:col-span-2">
            <label className="text-xs font-mono text-titanium-secondary">Moment Title *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Acoustic Levitation Array Calibration & Prior Art Defense"
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-bold text-white focus:outline-none focus:border-vedic-gold"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Campus Institution *</label>
            <select
              disabled={actor.role !== 'Apex Admin'}
              value={campusSlug}
              onChange={(e) => setCampusSlug(e.target.value as CanonicalCampusSlug)}
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold disabled:opacity-60"
            >
              {CANONICAL_CAMPUS_SLUGS.map((slug) => (
                <option key={slug} value={slug}>
                  {CAMPUS_BRIEFS[slug]?.displayName}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Academic Session / Year *</label>
            <input
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="e.g. Session 2025–26"
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
            />
          </div>
        </div>

        {/* Caption */}
        <div className="space-y-1.5">
          <label className="text-xs font-mono text-titanium-secondary">
            Editorial Caption & Technical Context *
          </label>
          <textarea
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Detailed description of what students are demonstrating, equipment utilized, and mentor feedback..."
            className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold leading-relaxed"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Student Focus Area *</label>
            <input
              type="text"
              value={studentFocus}
              onChange={(e) => setStudentFocus(e.target.value)}
              placeholder="e.g. Micro-Actuators & Tactile Interfaces"
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-sans text-white focus:outline-none focus:border-vedic-gold"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-mono text-titanium-secondary">Tags (comma separated) *</label>
            <input
              type="text"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="e.g. ATL Lab, Hardware, CleanTech"
              className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
            />
          </div>
        </div>

        {/* Image Selection */}
        <div className="space-y-3 pt-2 border-t border-white/[0.06]">
          <label className="text-xs font-mono text-titanium-secondary">
            Moment Image URL or Choose Preset
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="/images/sic-anveshan.jpg"
            className="w-full px-4 py-2.5 rounded-xl bg-obsidian-card border border-white/[0.1] text-xs font-mono text-white focus:outline-none focus:border-vedic-gold"
          />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
            {PRESET_GALLERY_IMAGES.map((preset) => (
              <button
                key={preset.src}
                type="button"
                onClick={() => setImage(preset.src)}
                className={`p-2 rounded-lg text-left text-[11px] font-mono border transition-colors ${
                  image === preset.src
                    ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/50 font-bold'
                    : 'bg-obsidian-card text-titanium-muted border-white/[0.06] hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Card Preview */}
        <div className="p-4 rounded-2xl bg-obsidian-card border border-white/[0.06] space-y-3">
          <div className="flex items-center gap-2 text-xs font-mono text-vedic-gold">
            <Eye className="w-3.5 h-3.5" />
            <span>Lightbox Card Simulation</span>
          </div>
          <div className="relative aspect-[16/9] w-full max-w-md rounded-xl overflow-hidden bg-obsidian-raised border border-white/[0.08] mx-auto">
            <Image
              src={image || '/images/sic-anveshan.jpg'}
              alt={title || 'Moment Preview'}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 400px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-4 flex flex-col justify-end">
              <span className="text-[10px] font-mono text-vedic-gold font-bold">
                {date} · {CAMPUS_BRIEFS[campusSlug]?.shortCode}
              </span>
              <h4 className="text-sm font-serif font-bold text-white">
                {title || 'Sample Moment Title'}
              </h4>
              <p className="text-[11px] text-titanium-secondary line-clamp-2">
                {caption || 'Editorial caption preview...'}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-mono text-titanium-muted">
            Submitting as: <strong className="text-white">{actor.name}</strong> ({actor.role})
          </span>

          <div className="flex items-center gap-3">
            {actor.role === 'Student Cell Lead' ? (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleSubmit('Pending Review')}
                className="px-6 py-2.5 rounded-xl bg-amber-400 text-black font-mono text-xs font-bold hover:bg-amber-300 transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{isSubmitting ? 'Submitting...' : 'Submit to Coordinator Review Queue'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleSubmit('Approved')}
                className="px-6 py-2.5 rounded-xl bg-emerald-500 text-black font-mono text-xs font-bold hover:bg-emerald-400 transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isSubmitting ? 'Publishing...' : 'Publish Live to Gallery'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
