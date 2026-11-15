import * as fs from 'fs';
import * as path from 'path';
import { CanonicalCampusSlug, resolveCampusSlug, CAMPUS_BRIEFS } from '../slugs';
import { CampusEnterprise, InnovationProject } from '../types';
import {
  PortalActor,
  PortalProject,
  PortalGalleryMoment,
  AuditLogEntry,
  SubmissionStatus,
  DeanSealRecord,
  ProjectRevisionSnapshot,
} from '../types/portal';
import {
  ProjectSubmissionInputSchema,
  EnterpriseUpdateInputSchema,
  GallerySubmissionInputSchema,
} from '../schema/portal';
import { CAMPUSES_DATA, MASTER_INNOVATION_WALL_PROJECTS } from './seed';

interface PortalStoreData {
  version: number;
  projects: PortalProject[];
  enterprises: Partial<Record<CanonicalCampusSlug, CampusEnterprise>>;
  galleryMoments: PortalGalleryMoment[];
  auditLogs: AuditLogEntry[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'portal-store.json');

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function getInitialStore(): PortalStoreData {
  return {
    version: 1,
    projects: [],
    enterprises: {},
    galleryMoments: [],
    auditLogs: [
      {
        id: 'audit-init-001',
        timestamp: new Date().toISOString(),
        action: 'PORTAL_RESET',
        authorName: 'Mr. Vishal Sanwatsar',
        authorRole: 'Apex Admin',
        campusId: 'consortium',
        targetId: 'consortium-root',
        targetType: 'system',
        summary: 'Consortium Contributor Portal online with Universal Dean Invariant active.',
        deanSignature: 'SIC-VS-INIT-786',
      },
    ],
  };
}

let memoryCache: PortalStoreData | null = null;
let lastMtimeMs = 0;

export function readStore(): PortalStoreData {
  try {
    ensureDataDir();
    if (fs.existsSync(STORE_FILE)) {
      const stat = fs.statSync(STORE_FILE);
      if (memoryCache && stat.mtimeMs === lastMtimeMs) {
        return memoryCache;
      }
      const raw = fs.readFileSync(STORE_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as PortalStoreData;
      memoryCache = parsed;
      lastMtimeMs = stat.mtimeMs;
      return parsed;
    }
  } catch (err) {
    console.error('Failed reading portal-store.json, initializing fresh store in-memory:', err);
  }
  if (memoryCache) {
    return memoryCache;
  }
  const initial = getInitialStore();
  memoryCache = initial;
  try {
    writeStore(initial);
  } catch {
    // Non-fatal if filesystem is temporarily read-only
  }
  return initial;
}

export function writeStore(data: PortalStoreData): void {
  memoryCache = data;
  try {
    ensureDataDir();
    const tempFile = `${STORE_FILE}.${Date.now()}.${Math.random().toString(36).substring(2, 6)}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, STORE_FILE);
    try {
      lastMtimeMs = fs.statSync(STORE_FILE).mtimeMs;
    } catch {
      lastMtimeMs = Date.now();
    }
  } catch (err) {
    try {
      fs.writeFileSync(STORE_FILE, JSON.stringify(data, null, 2), 'utf-8');
      lastMtimeMs = fs.statSync(STORE_FILE).mtimeMs;
    } catch (writeErr) {
      console.error('Failed writing portal-store.json:', writeErr);
    }
  }
}

export function resetPortalStore(actorName = 'System Test Harness'): void {
  const fresh = getInitialStore();
  fresh.auditLogs.push({
    id: `audit-reset-${Date.now()}`,
    timestamp: new Date().toISOString(),
    action: 'PORTAL_RESET',
    authorName: actorName,
    authorRole: 'Apex Admin',
    campusId: 'consortium',
    targetId: 'portal-store',
    targetType: 'system',
    summary: `Portal store reset to initial pristine state by ${actorName}.`,
    deanSignature: 'SIC-VS-RESET-OK',
  });
  writeStore(fresh);
}

// ────────────────────────────────────────────────────────────────
// ACCESS CONTROL & INVARIANT GUARDS
// ────────────────────────────────────────────────────────────────

export function assertDeanInvariant(actor: PortalActor): void {
  if (actor.role === 'Apex Admin') {
    if (actor.name !== 'Mr. Vishal Sanwatsar') {
      throw new Error(
        `Universal Dean Invariant Violation: Dean SIC must be "Mr. Vishal Sanwatsar". Attempted role escalation by: "${actor.name}".`
      );
    }
  }
}

export function assertCampusIsolation(
  actor: PortalActor,
  targetCampusId: CanonicalCampusSlug,
  actionDesc: string
): void {
  assertDeanInvariant(actor);

  // Apex Admin has consortium-wide clearance
  if (actor.role === 'Apex Admin') {
    return;
  }

  // Campus Coordinator is strictly bounded to their campus
  if (actor.role === 'Campus Coordinator') {
    if (actor.campusId !== targetCampusId) {
      throw new Error(
        `Campus Isolation Invariant Violation: Campus Coordinator for "${actor.campusId}" is forbidden from ${actionDesc} for campus "${targetCampusId}".`
      );
    }
    return;
  }

  // Student Cell Lead is strictly bounded to their campus AND cell
  if (actor.role === 'Student Cell Lead') {
    if (actor.campusId !== targetCampusId) {
      throw new Error(
        `Student Cell Lead Invariant Violation: Student from "${actor.campusId}" cannot operate on campus "${targetCampusId}".`
      );
    }
    return;
  }

  throw new Error(`Unauthorized role "${actor.role}" attempting ${actionDesc}.`);
}

// ────────────────────────────────────────────────────────────────
// AUDIT LOGGING HELPER
// ────────────────────────────────────────────────────────────────

function appendAuditLog(entry: Omit<AuditLogEntry, 'id' | 'timestamp'>): AuditLogEntry {
  const store = readStore();
  const log: AuditLogEntry = {
    ...entry,
    id: `audit-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    timestamp: new Date().toISOString(),
  };
  store.auditLogs.unshift(log);
  // Keep last 300 logs for telemetry
  if (store.auditLogs.length > 300) {
    store.auditLogs = store.auditLogs.slice(0, 300);
  }
  writeStore(store);
  return log;
}

export function getAuditLogs(): AuditLogEntry[] {
  const store = readStore();
  return [...store.auditLogs];
}

// ────────────────────────────────────────────────────────────────
// PROJECT SUBMISSIONS & APPROVAL WORKFLOW
// ────────────────────────────────────────────────────────────────

function generateSlug(title: string, campusSlug: string): string {
  let base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (!base || base.length < 2) {
    base = `project-${Date.now().toString(36)}`;
  }
  const prefix = campusSlug.replace('choithram-', '').replace('-school', '');
  return `${prefix}-${base}`.substring(0, 60).replace(/-+$/, '');
}

export function submitProject(
  rawInput: unknown,
  actor: PortalActor
): { success: true; project: PortalProject } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    const parsed = ProjectSubmissionInputSchema.parse(rawInput);

    // Enforce campus & cell isolation
    assertCampusIsolation(actor, parsed.campusId, 'submitting innovation project');

    if (actor.role === 'Student Cell Lead' && actor.cell && actor.cell !== parsed.cell) {
      throw new Error(
        `Student Cell Lead Invariant Violation: Scoped to cell "${actor.cell}", cannot submit for "${parsed.cell}".`
      );
    }

    const store = readStore();
    const campusBrief = CAMPUS_BRIEFS[parsed.campusId];
    const campusName = campusBrief ? campusBrief.displayName : parsed.campusId;

    const projectId = `proj-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    let slug = generateSlug(parsed.title, parsed.campusId);

    // Ensure slug does not collide with existing seed projects or store projects
    const allSlugs = new Set([
      ...MASTER_INNOVATION_WALL_PROJECTS.map((p) => p.slug),
      ...store.projects.map((p) => p.slug),
    ]);
    if (allSlugs.has(slug)) {
      slug = `${slug}-${Date.now().toString(36).substring(3, 7)}`;
    }

    const now = new Date().toISOString();

    // Privilege enforcement:
    // Only Apex Admin (Dean Vishal Sanwatsar) can directly approve a project at submission time.
    // Student Cell Leads and Faculty Coordinators submitting new projects must start in Draft or Pending Review.
    let initialStatus: SubmissionStatus;
    let deanSeal: DeanSealRecord | undefined = undefined;

    if (actor.role === 'Apex Admin' && parsed.status === 'Approved') {
      initialStatus = 'Approved';
      deanSeal = {
        sealedBy: 'Mr. Vishal Sanwatsar',
        sealedAt: now,
        remarks: 'Directly ratified by Universal Dean SIC.',
        auditSignature: `SIC-VS-DIRECT-${Date.now().toString(36).toUpperCase()}`,
      };
    } else if (parsed.status === 'Draft') {
      initialStatus = 'Draft';
    } else {
      initialStatus = 'Pending Review';
    }

    const newProject: PortalProject = {
      id: projectId,
      slug,
      title: parsed.title,
      campusId: parsed.campusId,
      campusName,
      cell: parsed.cell,
      domain: parsed.domain,
      stage: parsed.stage,
      summary: parsed.summary,
      problemStatement: parsed.problemStatement,
      solutionArchitecture: parsed.solutionArchitecture,
      studentInventors: parsed.studentInventors,
      facultyMentor: parsed.facultyMentor,
      tags: parsed.tags,
      sdgAlignments: parsed.sdgAlignments || [],
      metrics: parsed.metrics,
      featured: parsed.featured || false,
      dateAdded: now.split('T')[0],
      prototypeSpecs: parsed.prototypeSpecs,
      prototypeImageUrl: parsed.prototypeImageUrl,
      billOfMaterials: parsed.billOfMaterials || [],
      status: initialStatus,
      isLocked: false,
      submittedBy: actor,
      submittedAt: now,
      lastModifiedAt: now,
      deanSeal,
    };

    store.projects.unshift(newProject);
    writeStore(store);

    appendAuditLog({
      action: initialStatus === 'Approved' ? 'PROJECT_APPROVED' : 'PROJECT_SUBMITTED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: parsed.campusId,
      targetId: projectId,
      targetType: 'project',
      summary: `Innovation Project "${parsed.title}" submitted by ${actor.name} (${actor.role}) for ${campusName} [${initialStatus}].`,
      deanSignature: deanSeal?.auditSignature,
    });

    return { success: true, project: newProject };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown project submission error';
    return { success: false, error: message };
  }
}

export function updateProject(
  projectId: string,
  rawInput: unknown,
  actor: PortalActor
): { success: true; project: PortalProject } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    const parsed = ProjectSubmissionInputSchema.parse(rawInput);

    const store = readStore();
    const project = store.projects.find((p) => p.id === projectId);
    if (!project) {
      throw new Error(`Project with ID "${projectId}" not found in portal store.`);
    }

    if (project.isLocked && actor.role !== 'Apex Admin') {
      throw new Error(`Project "${project.title}" is administratively locked by Dean SIC and cannot be modified.`);
    }

    // Campus isolation
    assertCampusIsolation(actor, project.campusId, `updating project "${project.title}"`);

    // Student Cell Lead isolation
    if (actor.role === 'Student Cell Lead' && actor.cell && actor.cell !== project.cell) {
      throw new Error(
        `Student Cell Lead Invariant Violation: Scoped to cell "${actor.cell}", cannot edit project for cell "${project.cell}".`
      );
    }

    const now = new Date().toISOString();

    // Capture revision snapshot before modifying
    const snapshot: ProjectRevisionSnapshot = {
      timestamp: project.lastModifiedAt || project.submittedAt,
      modifiedBy: project.submittedBy.name,
      modifiedRole: project.submittedBy.role,
      title: project.title,
      summary: project.summary,
      problemStatement: project.problemStatement,
      solutionArchitecture: project.solutionArchitecture,
      metrics: project.metrics,
      domain: project.domain,
      stage: project.stage,
      billOfMaterials: project.billOfMaterials ? [...project.billOfMaterials] : [],
      studentInventors: project.studentInventors ? [...project.studentInventors] : [],
    };

    if (!project.revisions) {
      project.revisions = [];
    }
    project.revisions.unshift(snapshot);
    if (project.revisions.length > 10) {
      project.revisions = project.revisions.slice(0, 10);
    }

    // Determine target status
    let nextStatus: SubmissionStatus = project.status;
    if (actor.role === 'Student Cell Lead') {
      // Students can save as Draft or submit to Pending Review, but CANNOT self-approve
      nextStatus = parsed.status === 'Draft' ? 'Draft' : 'Pending Review';
    } else if (actor.role === 'Apex Admin') {
      nextStatus = parsed.status || project.status;
    } else if (actor.role === 'Campus Coordinator') {
      nextStatus = parsed.status === 'Draft' ? 'Draft' : 'Pending Review';
    }

    // Update fields
    project.title = parsed.title;
    project.domain = parsed.domain;
    project.stage = parsed.stage;
    project.summary = parsed.summary;
    project.problemStatement = parsed.problemStatement;
    project.solutionArchitecture = parsed.solutionArchitecture;
    project.studentInventors = parsed.studentInventors;
    project.facultyMentor = parsed.facultyMentor;
    project.tags = parsed.tags;
    project.sdgAlignments = parsed.sdgAlignments || [];
    project.metrics = parsed.metrics;
    project.prototypeSpecs = parsed.prototypeSpecs;
    project.prototypeImageUrl = parsed.prototypeImageUrl || project.prototypeImageUrl;
    project.billOfMaterials = parsed.billOfMaterials || [];
    project.status = nextStatus;
    project.lastModifiedAt = now;

    writeStore(store);

    appendAuditLog({
      action: 'PROJECT_UPDATED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: project.campusId,
      targetId: projectId,
      targetType: 'project',
      summary: `Project "${project.title}" specs updated by ${actor.name} (${actor.role}) [Revision ${project.revisions.length}]. Status: ${nextStatus}.`,
      deanSignature: project.deanSeal?.auditSignature,
    });

    return { success: true, project };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Update project failed';
    return { success: false, error: message };
  }
}

export function reviewProject(
  projectId: string,
  action: 'APPROVE' | 'REJECT' | 'REQUEST_REVISIONS',
  actor: PortalActor,
  notes?: string,
  remarks?: string
): { success: true; project: PortalProject } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);

    if (actor.role === 'Student Cell Lead') {
      throw new Error('Permission Denied: Student Cell Leads cannot approve or reject project submissions.');
    }

    const store = readStore();
    const project = store.projects.find((p) => p.id === projectId);
    if (!project) {
      throw new Error(`Project with ID "${projectId}" not found in portal registry.`);
    }

    if (project.isLocked && actor.role !== 'Apex Admin') {
      throw new Error(`Project "${project.title}" is administratively locked by Dean SIC.`);
    }

    // Check campus isolation for Coordinator
    assertCampusIsolation(actor, project.campusId, `reviewing project "${project.title}"`);

    const now = new Date().toISOString();
    let nextStatus: SubmissionStatus;

    if (action === 'APPROVE') {
      if (actor.role === 'Apex Admin') {
        // Universal Dean Seal Application
        project.deanSeal = {
          sealedBy: 'Mr. Vishal Sanwatsar',
          sealedAt: now,
          remarks: remarks || 'Empirically audited and ratified by Universal Dean SIC for Consortium Master Wall.',
          auditSignature: `SIC-VS-SEAL-${Date.now().toString(36).toUpperCase()}`,
        };
        nextStatus = 'Approved';
      } else {
        // Coordinator approval marks as Coordinator Endorsed, pending Dean Seal, OR approved locally
        nextStatus = 'Approved';
        project.reviewNotes = `Coordinator Endorsed by ${actor.name}: ${notes || 'Verified specifications.'}`;
      }
    } else if (action === 'REJECT') {
      nextStatus = 'Rejected';
      project.reviewNotes = notes || 'Submission did not meet consortium engineering standards.';
    } else {
      nextStatus = 'Draft';
      project.reviewNotes = notes || 'Revisions requested by faculty coordinator.';
    }

    project.status = nextStatus;
    project.lastModifiedAt = now;
    if (notes) project.reviewNotes = notes;

    writeStore(store);

    appendAuditLog({
      action:
        action === 'APPROVE'
          ? 'PROJECT_APPROVED'
          : action === 'REJECT'
          ? 'PROJECT_REJECTED'
          : 'PROJECT_UPDATED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: project.campusId,
      targetId: projectId,
      targetType: 'project',
      summary: `Project "${project.title}" reviewed by ${actor.name} (${actor.role}) -> ${nextStatus}. ${notes || ''}`,
      deanSignature: project.deanSeal?.auditSignature,
    });

    return { success: true, project };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Review action failed';
    return { success: false, error: message };
  }
}

export function toggleProjectLock(
  projectId: string,
  actor: PortalActor
): { success: true; isLocked: boolean } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    if (actor.role !== 'Apex Admin') {
      throw new Error('Permission Denied: Only Apex Admin (Dean SIC) can lock or unlock consortium records.');
    }

    const store = readStore();
    const project = store.projects.find((p) => p.id === projectId);
    if (!project) {
      throw new Error(`Project "${projectId}" not found.`);
    }

    project.isLocked = !project.isLocked;
    project.lastModifiedAt = new Date().toISOString();
    writeStore(store);

    appendAuditLog({
      action: project.isLocked ? 'PROJECT_LOCKED' : 'PROJECT_UNLOCKED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: project.campusId,
      targetId: projectId,
      targetType: 'project',
      summary: `Project "${project.title}" was ${project.isLocked ? 'LOCKED' : 'UNLOCKED'} by Universal Dean Mr. Vishal Sanwatsar.`,
      deanSignature: `SIC-VS-LOCK-${Date.now().toString(36).toUpperCase()}`,
    });

    return { success: true, isLocked: project.isLocked };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Lock toggle failed';
    return { success: false, error: message };
  }
}

export function getAllPortalProjects(): PortalProject[] {
  const store = readStore();
  return [...store.projects];
}

export function getApprovedPortalProjects(): PortalProject[] {
  const store = readStore();
  return store.projects.filter((p) => p.status === 'Approved');
}

export function getPortalProjectById(id: string): PortalProject | null {
  const store = readStore();
  return store.projects.find((p) => p.id === id) || null;
}

// ────────────────────────────────────────────────────────────────
// CAMPUS ENTERPRISE MANAGER & PERSISTENCE
// ────────────────────────────────────────────────────────────────

export function updateCampusEnterprise(
  rawInput: unknown,
  actor: PortalActor
): { success: true; enterprise: CampusEnterprise } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    const parsed = EnterpriseUpdateInputSchema.parse(rawInput);

    // Permission checks
    if (actor.role === 'Student Cell Lead') {
      throw new Error('Permission Denied: Student Cell Leads cannot modify the Campus Enterprise profile.');
    }

    assertCampusIsolation(actor, parsed.campusId, `modifying enterprise for ${parsed.campusId}`);

    const store = readStore();
    const campus = CAMPUSES_DATA.find((c) => c.canonicalSlug === parsed.campusId);
    if (!campus) {
      throw new Error(`Campus "${parsed.campusId}" not found in consortium database.`);
    }

    const updatedEnterprise: CampusEnterprise = {
      id: `ent-${parsed.campusId}`,
      campusId: parsed.campusId,
      companyName: parsed.companyName,
      brandTagline: parsed.brandTagline,
      philosophy: parsed.philosophy,
      foundingYear: parsed.foundingYear,
      status: parsed.status,
      accentTheme: parsed.accentTheme,
      executiveTeam: parsed.executiveTeam,
      products: parsed.products,
      metrics: parsed.metrics,
    };

    store.enterprises[parsed.campusId] = updatedEnterprise;
    writeStore(store);

    appendAuditLog({
      action: 'ENTERPRISE_UPDATED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: parsed.campusId,
      targetId: updatedEnterprise.id,
      targetType: 'enterprise',
      summary: `Campus Enterprise "${updatedEnterprise.companyName}" updated by ${actor.name} (${actor.role}).`,
    });

    return { success: true, enterprise: updatedEnterprise };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Enterprise update failed';
    return { success: false, error: message };
  }
}

export function getEffectiveCampusEnterprise(campusSlug: CanonicalCampusSlug): CampusEnterprise {
  const store = readStore();
  if (store.enterprises[campusSlug]) {
    return store.enterprises[campusSlug]!;
  }
  const campus = CAMPUSES_DATA.find((c) => c.canonicalSlug === campusSlug);
  if (!campus) {
    throw new Error(`Campus "${campusSlug}" not found.`);
  }
  return campus.enterprise;
}

// ────────────────────────────────────────────────────────────────
// GALLERY MOMENT PUBLISHER & WORKFLOW
// ────────────────────────────────────────────────────────────────

export function submitGalleryMoment(
  rawInput: unknown,
  actor: PortalActor
): { success: true; moment: PortalGalleryMoment } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    const parsed = GallerySubmissionInputSchema.parse(rawInput);

    assertCampusIsolation(actor, parsed.campusSlug, `publishing gallery moment for ${parsed.campusSlug}`);

    const store = readStore();
    const campusBrief = CAMPUS_BRIEFS[parsed.campusSlug];
    const campusName = campusBrief ? campusBrief.displayName : parsed.campusSlug;

    const momentId = `gallery-sub-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`;
    const now = new Date().toISOString();

    // Privilege enforcement:
    // Only Apex Admin and Campus Coordinators can directly approve gallery moments.
    // Student Cell Leads MUST start in Draft or Pending Review.
    let initialStatus: SubmissionStatus;
    let deanSeal: DeanSealRecord | undefined = undefined;

    if (actor.role === 'Apex Admin' && parsed.status === 'Approved') {
      initialStatus = 'Approved';
      deanSeal = {
        sealedBy: 'Mr. Vishal Sanwatsar',
        sealedAt: now,
        remarks: 'Directly verified by Universal Dean SIC for consortium visual archive.',
        auditSignature: `SIC-VS-GALLERY-${Date.now().toString(36).toUpperCase()}`,
      };
    } else if (actor.role === 'Campus Coordinator' && parsed.status === 'Approved') {
      initialStatus = 'Approved';
    } else if (parsed.status === 'Draft') {
      initialStatus = 'Draft';
    } else {
      initialStatus = 'Pending Review';
    }

    const newMoment: PortalGalleryMoment = {
      id: momentId,
      campus: campusName,
      campusSlug: parsed.campusSlug,
      image: parsed.image,
      title: parsed.title,
      caption: parsed.caption,
      date: parsed.date,
      studentFocus: parsed.studentFocus,
      tags: parsed.tags,
      status: initialStatus,
      submittedBy: actor,
      submittedAt: now,
      deanSeal,
    };

    store.galleryMoments.unshift(newMoment);
    writeStore(store);

    appendAuditLog({
      action: initialStatus === 'Approved' ? 'GALLERY_APPROVED' : 'GALLERY_SUBMITTED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: parsed.campusSlug,
      targetId: momentId,
      targetType: 'gallery',
      summary: `Gallery moment "${parsed.title}" submitted by ${actor.name} (${actor.role}) [${initialStatus}].`,
      deanSignature: deanSeal?.auditSignature,
    });

    return { success: true, moment: newMoment };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gallery submission failed';
    return { success: false, error: message };
  }
}

export function reviewGalleryMoment(
  momentId: string,
  action: 'APPROVE' | 'REJECT',
  actor: PortalActor,
  notes?: string
): { success: true; moment: PortalGalleryMoment } | { success: false; error: string } {
  try {
    assertDeanInvariant(actor);
    if (actor.role === 'Student Cell Lead') {
      throw new Error('Student Cell Leads cannot approve gallery submissions.');
    }

    const store = readStore();
    const moment = store.galleryMoments.find((m) => m.id === momentId);
    if (!moment) {
      throw new Error(`Gallery moment "${momentId}" not found.`);
    }

    assertCampusIsolation(actor, moment.campusSlug, `reviewing gallery moment "${moment.title}"`);

    const now = new Date().toISOString();
    if (action === 'APPROVE') {
      moment.status = 'Approved';
      if (actor.role === 'Apex Admin') {
        moment.deanSeal = {
          sealedBy: 'Mr. Vishal Sanwatsar',
          sealedAt: now,
          remarks: 'Living archive moment ratified by Universal Dean SIC.',
          auditSignature: `SIC-VS-GALLERY-OK-${Date.now().toString(36).toUpperCase()}`,
        };
      }
    } else {
      moment.status = 'Rejected';
      moment.reviewNotes = notes;
    }

    writeStore(store);

    appendAuditLog({
      action: action === 'APPROVE' ? 'GALLERY_APPROVED' : 'GALLERY_REJECTED',
      authorName: actor.name,
      authorRole: actor.role,
      campusId: moment.campusSlug,
      targetId: momentId,
      targetType: 'gallery',
      summary: `Gallery moment "${moment.title}" ${action === 'APPROVE' ? 'APPROVED' : 'REJECTED'} by ${actor.name}.`,
      deanSignature: moment.deanSeal?.auditSignature,
    });

    return { success: true, moment };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Gallery review failed';
    return { success: false, error: message };
  }
}

export function getApprovedGalleryMoments(campusSlug?: CanonicalCampusSlug): PortalGalleryMoment[] {
  const store = readStore();
  let list = store.galleryMoments.filter((m) => m.status === 'Approved');
  if (campusSlug) {
    list = list.filter((m) => m.campusSlug === campusSlug);
  }
  return list;
}

export function getAllGalleryMoments(): PortalGalleryMoment[] {
  const store = readStore();
  return [...store.galleryMoments];
}
