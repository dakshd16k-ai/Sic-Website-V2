import { CanonicalCampusSlug } from '../slugs';
import { CellType, ProjectStage, StudentLeader, EnterpriseProduct, CampusEnterprise, InnovationProject } from './index';

export type PortalRole = 'Apex Admin' | 'Campus Coordinator' | 'Student Cell Lead';

export interface PortalActor {
  role: PortalRole;
  name: string;
  campusId?: CanonicalCampusSlug | 'all';
  cell?: CellType;
  email?: string;
  avatarInitials?: string;
}

export type SubmissionStatus = 'Draft' | 'Pending Review' | 'Approved' | 'Rejected';

export interface BOMItem {
  id: string;
  item: string;
  cost: string;
  purpose: string;
}

export interface StudentInventorInput {
  name: string;
  grade: string;
  role: string;
}

export interface DeanSealRecord {
  sealedBy: 'Mr. Vishal Sanwatsar';
  sealedAt: string;
  remarks: string;
  auditSignature: string;
}

export interface ProjectRevisionSnapshot {
  timestamp: string;
  modifiedBy: string;
  modifiedRole: PortalRole;
  title: string;
  summary: string;
  problemStatement: string;
  solutionArchitecture: string;
  metrics: string;
  domain: string;
  stage: ProjectStage;
  billOfMaterials: BOMItem[];
  studentInventors: StudentInventorInput[];
}

export interface PortalProject extends InnovationProject {
  status: SubmissionStatus;
  isLocked?: boolean;
  submittedBy: PortalActor;
  submittedAt: string;
  lastModifiedAt: string;
  reviewNotes?: string;
  deanSeal?: DeanSealRecord;
  billOfMaterials?: BOMItem[];
  prototypeImageUrl?: string;
  revisions?: ProjectRevisionSnapshot[];
}

export interface PortalGalleryMoment {
  id: string;
  campus: string;
  campusSlug: CanonicalCampusSlug;
  image: string;
  title: string;
  caption: string;
  date: string;
  studentFocus: string;
  tags: string[];
  status: SubmissionStatus;
  submittedBy: PortalActor;
  submittedAt: string;
  reviewNotes?: string;
  deanSeal?: DeanSealRecord;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  action:
    | 'PROJECT_CREATED'
    | 'PROJECT_UPDATED'
    | 'PROJECT_SUBMITTED'
    | 'PROJECT_APPROVED'
    | 'PROJECT_REJECTED'
    | 'PROJECT_LOCKED'
    | 'PROJECT_UNLOCKED'
    | 'ENTERPRISE_UPDATED'
    | 'GALLERY_SUBMITTED'
    | 'GALLERY_APPROVED'
    | 'GALLERY_REJECTED'
    | 'PORTAL_RESET';
  authorName: string;
  authorRole: PortalRole;
  campusId?: CanonicalCampusSlug | 'consortium';
  targetId: string;
  targetType: 'project' | 'enterprise' | 'gallery' | 'system';
  summary: string;
  details?: Record<string, unknown>;
  deanSignature?: string;
}

export interface PreconfiguredPersona {
  id: string;
  label: string;
  actor: PortalActor;
  badge: string;
  description: string;
}

export const PRECONFIGURED_PERSONAS: PreconfiguredPersona[] = [
  {
    id: 'dean-vishal',
    label: 'Mr. Vishal Sanwatsar',
    badge: 'Apex Admin · Consortium Dean',
    description: 'Consortium-wide clearance. Universal audit approvals, final Dean seal, lock/unlock authority.',
    actor: {
      role: 'Apex Admin',
      name: 'Mr. Vishal Sanwatsar',
      campusId: 'all',
      email: 'dean.sic@choithramschool.com',
      avatarInitials: 'VS',
    },
  },
  {
    id: 'coord-manik-bagh',
    label: 'Mr. Mayank Godbole',
    badge: 'Campus Coordinator · Manik Bagh',
    description: 'Scoped to Manik Bagh. ATL lab supervision, student draft reviews, enterprise manager.',
    actor: {
      role: 'Campus Coordinator',
      name: 'Mr. Mayank Godbole',
      campusId: 'manik-bagh',
      email: 'mayank.godbole@choithramschool.com',
      avatarInitials: 'MG',
    },
  },
  {
    id: 'coord-north-campus',
    label: 'Dr. Rajesh Sharma',
    badge: 'Campus Coordinator · North Campus',
    description: 'Scoped to North Campus (Nipania). Agritech IoT oversight, venture review.',
    actor: {
      role: 'Campus Coordinator',
      name: 'Dr. Rajesh Sharma',
      campusId: 'north-campus',
      email: 'rajesh.sharma@choithram.net',
      avatarInitials: 'RS',
    },
  },
  {
    id: 'coord-international',
    label: 'Mrs. Shalini Verma',
    badge: 'Campus Coordinator · Choithram Intl',
    description: 'Scoped to Choithram International. IB CAS & assistive tech review.',
    actor: {
      role: 'Campus Coordinator',
      name: 'Mrs. Shalini Verma',
      campusId: 'international',
      email: 'shalini.verma@choithraminternational.com',
      avatarInitials: 'SV',
    },
  },
  {
    id: 'coord-tirathbai',
    label: 'Mr. Harish Wadhwani',
    badge: 'Campus Coordinator · Tirathbai Kalachand',
    description: 'Scoped to Tirathbai Kalachand. Frugal science & maker lab coordinator.',
    actor: {
      role: 'Campus Coordinator',
      name: 'Mr. Harish Wadhwani',
      campusId: 'tirathbai-kalachand',
      email: 'harish.wadhwani@choithram.org',
      avatarInitials: 'HW',
    },
  },
  {
    id: 'student-mb-icell',
    label: 'Aarav Sharma',
    badge: 'Student Cell Lead · MB I-Cell',
    description: 'Scoped to Manik Bagh I-Cell. Hardware drafts, patent specs, research telemetry.',
    actor: {
      role: 'Student Cell Lead',
      name: 'Aarav Sharma',
      campusId: 'manik-bagh',
      cell: 'I-Cell',
      avatarInitials: 'AS',
    },
  },
  {
    id: 'student-nc-ecell',
    label: 'Dia Mehta',
    badge: 'Student Cell Lead · NC E-Cell',
    description: 'Scoped to North Campus E-Cell. Commercial product specs, startup incubation.',
    actor: {
      role: 'Student Cell Lead',
      name: 'Dia Mehta',
      campusId: 'north-campus',
      cell: 'E-Cell',
      avatarInitials: 'DM',
    },
  },
  {
    id: 'student-ci-earth',
    label: 'Arjun Patel',
    badge: 'Student Cell Lead · CI Good Earth',
    description: 'Scoped to Choithram Intl Good Earth. Bio-materials, SDG projects, gallery submissions.',
    actor: {
      role: 'Student Cell Lead',
      name: 'Arjun Patel',
      campusId: 'international',
      cell: 'Good Earth',
      avatarInitials: 'AP',
    },
  },
];
