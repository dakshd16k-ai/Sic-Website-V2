'use client';

import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Layers,
  Briefcase,
  Camera,
  Clock,
  Activity,
  ShieldCheck,
  FileText,
  AlertTriangle,
} from 'lucide-react';
import {
  PortalActor,
  PortalProject,
  PortalGalleryMoment,
  AuditLogEntry,
  PRECONFIGURED_PERSONAS,
} from '../../lib/types/portal';
import { CanonicalCampusSlug } from '../../lib/slugs';
import { CampusEnterprise } from '../../lib/types';
import PortalHeader from './PortalHeader';
import PortalContextSwitcher from './PortalContextSwitcher';
import PortalOverviewTab from './PortalOverviewTab';
import ProjectWizardTab from './ProjectWizardTab';
import EnterpriseManagerTab from './EnterpriseManagerTab';
import GalleryPublisherTab from './GalleryPublisherTab';
import ReviewQueueTab from './ReviewQueueTab';
import AuditLedgerTab from './AuditLedgerTab';
import { resetStoreAction, getPortalDataAction } from '../../app/portal/actions';

interface PortalWorkspaceProps {
  initialProjects: PortalProject[];
  initialGalleryMoments: PortalGalleryMoment[];
  initialEnterprises?: Partial<Record<CanonicalCampusSlug, CampusEnterprise>>;
  initialAuditLogs: AuditLogEntry[];
  totalSeedCount: number;
}

export default function PortalWorkspace({
  initialProjects,
  initialGalleryMoments,
  initialEnterprises = {},
  initialAuditLogs,
  totalSeedCount,
}: PortalWorkspaceProps) {
  // Current active actor (defaults to Dean Vishal Sanwatsar for immediate testing clearance)
  const [actor, setActor] = useState<PortalActor>(PRECONFIGURED_PERSONAS[0].actor);
  const [activeTab, setActiveTab] = useState<string>('overview');
  const [editingProject, setEditingProject] = useState<PortalProject | null>(null);

  const [projects, setProjects] = useState<PortalProject[]>(initialProjects);
  const [galleryMoments, setGalleryMoments] = useState<PortalGalleryMoment[]>(initialGalleryMoments);
  const [enterprises, setEnterprises] = useState<Partial<Record<CanonicalCampusSlug, CampusEnterprise>>>(initialEnterprises);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(initialAuditLogs);
  const [isResetting, setIsResetting] = useState(false);

  // Sync / refresh helper
  const refreshData = async () => {
    try {
      const data = await getPortalDataAction();
      setProjects(data.projects);
      setGalleryMoments(data.galleryMoments);
      setEnterprises(data.enterprises);
      setAuditLogs(data.auditLogs);
    } catch (err) {
      console.error('Failed refreshing portal data:', err);
    }
  };

  const handleResetStore = async () => {
    if (!window.confirm('Reset all portal submissions and restore clean initial state?')) {
      return;
    }
    setIsResetting(true);
    await resetStoreAction(actor.name);
    await refreshData();
    setIsResetting(false);
  };

  const handleProjectCreated = (newProject: PortalProject) => {
    setProjects([newProject, ...projects.filter((p) => p.id !== newProject.id)]);
    setEditingProject(null);
    refreshData();
  };

  const handleEditProject = (project: PortalProject) => {
    setEditingProject(project);
    setActiveTab('new-project');
  };

  const handleProjectUpdated = (updatedProject: PortalProject) => {
    setProjects(projects.map((p) => (p.id === updatedProject.id ? updatedProject : p)));
    refreshData();
  };

  const handleEnterpriseUpdated = (updatedEnterprise: CampusEnterprise) => {
    refreshData();
  };

  const handleMomentSubmitted = (newMoment: PortalGalleryMoment) => {
    setGalleryMoments([newMoment, ...galleryMoments.filter((m) => m.id !== newMoment.id)]);
    refreshData();
  };

  const handleGalleryUpdated = (updatedMoment: PortalGalleryMoment) => {
    setGalleryMoments(galleryMoments.map((m) => (m.id === updatedMoment.id ? updatedMoment : m)));
    refreshData();
  };

  // Pending count for badge
  const pendingCount =
    projects.filter((p) => p.status === 'Pending Review').length +
    galleryMoments.filter((m) => m.status === 'Pending Review').length;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Layers },
    { id: 'new-project', label: 'New Innovation Wizard', icon: Sparkles },
    { id: 'enterprise', label: 'Campus Enterprise', icon: Briefcase },
    { id: 'gallery', label: 'Gallery Publisher', icon: Camera },
    { id: 'review-queue', label: 'Review Queue', icon: Clock, badge: pendingCount > 0 ? pendingCount : undefined },
    { id: 'audit-log', label: 'Audit Ledger', icon: Activity },
  ];

  return (
    <div className="space-y-10">
      {/* Header & Persona Bar */}
      <PortalHeader
        actor={actor}
        onResetStore={handleResetStore}
        isResetting={isResetting}
      />

      {/* Role & Campus Context Switcher */}
      <PortalContextSwitcher actor={actor} onChangeActor={setActor} />

      {/* Navigation Tabs Bar */}
      <div className="border-b border-white/[0.08] flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-semibold transition-all flex items-center gap-2 shrink-0 border ${
                isActive
                  ? 'bg-vedic-gold text-black border-vedic-gold shadow-lg font-bold'
                  : 'bg-obsidian-surface text-titanium-secondary hover:text-white border-white/[0.06] hover:border-vedic-gold/30'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span
                  className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-black text-amber-300' : 'bg-amber-400 text-black'
                  }`}
                >
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Workspace Tab Contents */}
      <div className="min-h-[500px]">
        {activeTab === 'overview' && (
          <PortalOverviewTab
            actor={actor}
            projects={projects}
            galleryMoments={galleryMoments}
            auditLogs={auditLogs}
            totalSeedCount={totalSeedCount}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'new-project' && (
          <ProjectWizardTab
            actor={actor}
            onProjectCreated={handleProjectCreated}
            editingProject={editingProject}
            onCancelEdit={() => setEditingProject(null)}
            allProjects={projects}
          />
        )}

        {activeTab === 'enterprise' && (
          <EnterpriseManagerTab
            actor={actor}
            enterprises={enterprises}
            onEnterpriseUpdated={handleEnterpriseUpdated}
          />
        )}

        {activeTab === 'gallery' && (
          <GalleryPublisherTab actor={actor} onMomentSubmitted={handleMomentSubmitted} />
        )}

        {activeTab === 'review-queue' && (
          <ReviewQueueTab
            actor={actor}
            projects={projects}
            galleryMoments={galleryMoments}
            onProjectUpdated={handleProjectUpdated}
            onGalleryUpdated={handleGalleryUpdated}
            onEditProject={handleEditProject}
          />
        )}

        {activeTab === 'audit-log' && (
          <AuditLedgerTab actor={actor} auditLogs={auditLogs} />
        )}
      </div>
    </div>
  );
}
