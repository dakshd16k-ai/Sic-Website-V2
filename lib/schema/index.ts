import { z } from 'zod';
import { CANONICAL_CAMPUS_SLUGS } from '../slugs';

export const CanonicalCampusSlugSchema = z.enum(CANONICAL_CAMPUS_SLUGS);
export const CellTypeSchema = z.enum(['I-Cell', 'E-Cell', 'Good Earth']);
export const ProjectStageSchema = z.enum(['Ideation', 'Prototype', 'Validation', 'Production/Market']);
export const AccentColorSchema = z.enum(['indigo', 'amber', 'emerald', 'gold']);

export const ApexLeaderSchema = z.object({
  id: z.string(),
  name: z.string(),
  title: z.string(),
  roleCategory: z.enum(['Universal Dean', 'Chairman', 'Convener', 'Advisor']),
  isConsortiumUniversal: z.boolean(),
  credentials: z.string(),
  bio: z.string(),
  quote: z.string().optional(),
  initials: z.string(),
  email: z.string().email().optional(),
});

export const StudentLeaderSchema = z.object({
  name: z.string(),
  role: z.string(),
  grade: z.string().optional(),
  bio: z.string().optional(),
});

export const EnterpriseProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.string(),
  description: z.string(),
  priceOrStage: z.string(),
  impactMetric: z.string(),
  badge: z.string().optional(),
});

export const CampusEnterpriseSchema = z.object({
  id: z.string(),
  campusId: CanonicalCampusSlugSchema,
  companyName: z.string(),
  brandTagline: z.string(),
  philosophy: z.string(),
  foundingYear: z.number().int().positive(),
  status: z.enum(['Active', 'Incubating', 'Scaling']),
  accentTheme: z.enum(['indigo', 'amber', 'emerald', 'gold']),
  executiveTeam: z.array(StudentLeaderSchema),
  products: z.array(EnterpriseProductSchema),
  metrics: z.object({
    unitsOrOrders: z.string().optional(),
    beneficiariesOrReach: z.string(),
    sustainabilityScore: z.string(),
    incubationStage: z.string(),
  }),
});

export const CellActivitySchema = z.object({
  title: z.string(),
  description: z.string(),
});

export const CampusCellInfoSchema = z.object({
  cellType: CellTypeSchema,
  title: z.string(),
  subtitle: z.string(),
  description: z.string(),
  studentHeadName: z.string(),
  studentHeadGrade: z.string().optional(),
  isAnnounced: z.boolean(),
  accentColor: z.enum(['indigo', 'amber', 'emerald']),
  keyActivities: z.array(CellActivitySchema),
});

export const CampusLeadershipMemberSchema = z.object({
  name: z.string(),
  role: z.string(),
  designation: z.string(),
  email: z.string().optional(),
  initials: z.string(),
  isDeanConstant: z.boolean().optional(),
});

export const CampusProfileSchema = z.object({
  id: CanonicalCampusSlugSchema,
  name: z.string(),
  shortName: z.string(),
  canonicalSlug: CanonicalCampusSlugSchema,
  aliases: z.array(z.string()),
  tagline: z.string(),
  description: z.string(),
  established: z.number().int().positive(),
  campusDean: z.literal('Mr. Vishal Sanwatsar'), // Enforces Mr. Vishal Sanwatsar as the universal constant
  campusDeanTitle: z.string(),
  leadership: z.array(CampusLeadershipMemberSchema),
  cells: z.array(CampusCellInfoSchema),
  enterprise: CampusEnterpriseSchema,
  stats: z.object({
    activeProjects: z.number().int().nonnegative(),
    studentInnovators: z.number().int().nonnegative(),
    mentors: z.number().int().nonnegative(),
    patentsOrPrototypes: z.number().int().nonnegative(),
  }),
  atlLab: z.object({
    hasAtalTinkeringLab: z.boolean(),
    labName: z.string(),
    labInCharge: z.string(),
    equipmentHighlights: z.array(z.string()),
  }),
  contact: z.object({
    email: z.string().email(),
    phone: z.string(),
    address: z.string(),
  }),
});

export const InnovationProjectSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  campusId: CanonicalCampusSlugSchema,
  campusName: z.string(),
  cell: CellTypeSchema,
  domain: z.string(),
  stage: ProjectStageSchema,
  summary: z.string(),
  problemStatement: z.string(),
  solutionArchitecture: z.string(),
  studentInventors: z.array(
    z.object({
      name: z.string(),
      grade: z.string(),
      role: z.string(),
    })
  ),
  facultyMentor: z.object({
    name: z.string(),
    designation: z.string(),
  }),
  tags: z.array(z.string()),
  sdgAlignments: z.array(z.string()),
  metrics: z.string(),
  featured: z.boolean(),
  dateAdded: z.string(),
  prototypeSpecs: z.string().optional(),
});

export const InnoVerseTrackSchema = z.object({
  id: z.string(),
  title: z.string(),
  cellAlignment: CellTypeSchema,
  tagline: z.string(),
  eligibility: z.string(),
  problemStatements: z.array(z.string()),
  awards: z.string(),
});

export const InnoVerseConfigSchema = z.object({
  year: z.number().int(),
  edition: string_or_number(),
  theme: z.string(),
  description: z.string(),
  tracks: z.array(InnoVerseTrackSchema),
  timeline: z.array(
    z.object({
      phase: z.string(),
      date: z.string(),
      description: z.string(),
      status: z.enum(['completed', 'active', 'upcoming']),
    })
  ),
  grandJuryDean: z.literal('Mr. Vishal Sanwatsar'),
});

function string_or_number() {
  return z.union([z.string(), z.number()]).transform(String);
}
