import { CanonicalCampusSlug } from '../slugs';

export type CellType = 'I-Cell' | 'E-Cell' | 'Good Earth';
export type ProjectStage = 'Ideation' | 'Prototype' | 'Validation' | 'Production/Market';
export type AccentColor = 'indigo' | 'amber' | 'emerald';

export interface ApexLeader {
  id: string;
  name: string;
  title: string;
  roleCategory: 'Universal Dean' | 'Chairman' | 'Convener' | 'Advisor';
  isConsortiumUniversal: boolean;
  credentials: string;
  bio: string;
  quote?: string;
  initials: string;
  email?: string;
}

export interface StudentLeader {
  name: string;
  role: string;
  grade?: string;
  bio?: string;
}

export interface EnterpriseProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  priceOrStage: string;
  impactMetric: string;
  badge?: string;
}

export interface CampusEnterprise {
  id: string;
  campusId: CanonicalCampusSlug;
  companyName: string;
  brandTagline: string;
  philosophy: string;
  foundingYear: number;
  status: 'Active' | 'Incubating' | 'Scaling';
  accentTheme: 'indigo' | 'amber' | 'emerald' | 'gold';
  executiveTeam: StudentLeader[];
  products: EnterpriseProduct[];
  metrics: {
    unitsOrOrders?: string;
    beneficiariesOrReach: string;
    sustainabilityScore: string;
    incubationStage: string;
  };
}

export interface CellActivity {
  title: string;
  description: string;
}

export interface CampusCellInfo {
  cellType: CellType;
  title: string;
  subtitle: string;
  description: string;
  studentHeadName: string;
  studentHeadGrade?: string;
  isAnnounced: boolean;
  accentColor: AccentColor;
  keyActivities: CellActivity[];
}

export interface CampusLeadershipMember {
  name: string;
  role: string;
  designation: string;
  email?: string;
  initials: string;
  isDeanConstant?: boolean;
}

export interface CampusProfile {
  id: CanonicalCampusSlug;
  name: string;
  shortName: string;
  canonicalSlug: CanonicalCampusSlug;
  aliases: string[];
  tagline: string;
  description: string;
  established: number;
  campusDean: string; // Guaranteed to be "Mr. Vishal Sanwatsar"
  campusDeanTitle: string;
  leadership: CampusLeadershipMember[];
  cells: CampusCellInfo[];
  enterprise: CampusEnterprise;
  stats: {
    activeProjects: number;
    studentInnovators: number;
    mentors: number;
    patentsOrPrototypes: number;
  };
  atlLab: {
    hasAtalTinkeringLab: boolean;
    labName: string;
    labInCharge: string;
    equipmentHighlights: string[];
  };
  contact: {
    email: string;
    phone: string;
    address: string;
  };
}

export interface InnovationProject {
  id: string;
  slug: string;
  title: string;
  campusId: CanonicalCampusSlug;
  campusName: string;
  cell: CellType;
  domain: string;
  stage: ProjectStage;
  summary: string;
  problemStatement: string;
  solutionArchitecture: string;
  studentInventors: Array<{
    name: string;
    grade: string;
    role: string;
  }>;
  facultyMentor: {
    name: string;
    designation: string;
  };
  tags: string[];
  sdgAlignments: string[];
  metrics: string;
  featured: boolean;
  dateAdded: string;
  prototypeSpecs?: string;
}

export interface InnoVerseTrack {
  id: string;
  title: string;
  cellAlignment: CellType;
  tagline: string;
  eligibility: string;
  problemStatements: string[];
  awards: string;
}

export interface InnoVerseTimelineEvent {
  phase: string;
  date: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
}

export interface InnoVerseConfig {
  year: number;
  edition: string;
  theme: string;
  description: string;
  tracks: InnoVerseTrack[];
  timeline: InnoVerseTimelineEvent[];
  grandJuryDean: string; // Mr. Vishal Sanwatsar
}

export interface SICEvent {
  id: string;
  title: string;
  campusId?: CanonicalCampusSlug | 'all';
  campusName: string;
  date: string;
  category: 'Hackathon' | 'E-Summit' | 'Exhibition' | 'Workshop' | 'Climate';
  description: string;
  location: string;
  attendeesCount: number;
}
