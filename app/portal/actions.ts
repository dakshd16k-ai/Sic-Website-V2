'use server';

import { revalidatePath } from 'next/cache';
import {
  submitProject,
  updateProject,
  reviewProject,
  toggleProjectLock,
  updateCampusEnterprise,
  submitGalleryMoment,
  reviewGalleryMoment,
  resetPortalStore,
  getAllPortalProjects,
  getAllGalleryMoments,
  getAuditLogs,
  readStore,
} from '../../lib/db/portalStore';
import { PortalActor } from '../../lib/types/portal';
import { CanonicalCampusSlug } from '../../lib/slugs';

export async function submitProjectAction(input: unknown, actor: PortalActor) {
  const result = submitProject(input, actor);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath('/wall');
      revalidatePath(`/campus/${result.project.campusId}`);
      revalidatePath('/portal');
    } catch {
      // Revalidation may not be available outside Next request context
    }
  }
  return result;
}

export async function updateProjectAction(projectId: string, input: unknown, actor: PortalActor) {
  const result = updateProject(projectId, input, actor);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath('/wall');
      revalidatePath(`/campus/${result.project.campusId}`);
      revalidatePath('/portal');
    } catch {
      // Revalidation may not be available outside Next request context
    }
  }
  return result;
}

export async function reviewProjectAction(
  projectId: string,
  action: 'APPROVE' | 'REJECT' | 'REQUEST_REVISIONS',
  actor: PortalActor,
  notes?: string,
  remarks?: string
) {
  const result = reviewProject(projectId, action, actor, notes, remarks);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath('/wall');
      revalidatePath(`/campus/${result.project.campusId}`);
      revalidatePath('/portal');
    } catch {}
  }
  return result;
}

export async function toggleProjectLockAction(projectId: string, actor: PortalActor) {
  const result = toggleProjectLock(projectId, actor);
  if (result.success) {
    try {
      revalidatePath('/portal');
    } catch {}
  }
  return result;
}

export async function updateEnterpriseAction(input: unknown, actor: PortalActor) {
  const result = updateCampusEnterprise(input, actor);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath(`/campus/${result.enterprise.campusId}`);
      revalidatePath('/portal');
    } catch {}
  }
  return result;
}

export async function submitGalleryAction(input: unknown, actor: PortalActor) {
  const result = submitGalleryMoment(input, actor);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath('/gallery');
      revalidatePath(`/campus/${result.moment.campusSlug}`);
      revalidatePath('/portal');
    } catch {}
  }
  return result;
}

export async function reviewGalleryAction(
  momentId: string,
  action: 'APPROVE' | 'REJECT',
  actor: PortalActor,
  notes?: string
) {
  const result = reviewGalleryMoment(momentId, action, actor, notes);
  if (result.success) {
    try {
      revalidatePath('/');
      revalidatePath('/gallery');
      revalidatePath(`/campus/${result.moment.campusSlug}`);
      revalidatePath('/portal');
    } catch {}
  }
  return result;
}

export async function resetStoreAction(actorName = 'Consortium Administrator') {
  resetPortalStore(actorName);
  try {
    revalidatePath('/');
    revalidatePath('/wall');
    revalidatePath('/gallery');
    revalidatePath('/portal');
  } catch {}
  return { success: true };
}

export async function getPortalDataAction() {
  const store = readStore();
  return {
    projects: store.projects,
    galleryMoments: store.galleryMoments,
    enterprises: store.enterprises,
    auditLogs: store.auditLogs,
  };
}
