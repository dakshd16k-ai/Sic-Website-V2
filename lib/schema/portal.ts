import { z } from 'zod';
import { CanonicalCampusSlugSchema, CellTypeSchema, ProjectStageSchema, StudentLeaderSchema, EnterpriseProductSchema } from './index';
import { CANONICAL_CAMPUS_SLUGS } from '../slugs';

export const PortalRoleSchema = z.enum(['Apex Admin', 'Campus Coordinator', 'Student Cell Lead']);

export const PortalActorSchema = z.object({
  role: PortalRoleSchema,
  name: z.string().min(2, 'Name must be at least 2 characters'),
  campusId: z.union([CanonicalCampusSlugSchema, z.literal('all')]).optional(),
  cell: CellTypeSchema.optional(),
  email: z.string().email().optional(),
  avatarInitials: z.string().max(3).optional(),
});

export const BOMItemSchema = z.object({
  id: z.string(),
  item: z.string().min(2, 'Component name is required'),
  cost: z.string().min(1, 'Cost / valuation is required'),
  purpose: z.string().min(2, 'Technical purpose is required'),
});

export const StudentInventorInputSchema = z.object({
  name: z.string().min(2, 'Student name is required'),
  grade: z.string().min(1, 'Grade/Class is required'),
  role: z.string().min(2, 'Lead role is required'),
});

export const FacultyMentorInputSchema = z.object({
  name: z.string().min(2, 'Faculty name is required'),
  designation: z.string().min(2, 'Designation is required'),
});

export const ProjectSubmissionInputSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  campusId: CanonicalCampusSlugSchema,
  cell: CellTypeSchema,
  domain: z.string().min(2, 'Domain/Field is required'),
  stage: ProjectStageSchema,
  summary: z.string().min(10, 'Summary must be at least 10 characters'),
  problemStatement: z.string().min(15, 'Problem statement must be at least 15 characters'),
  solutionArchitecture: z.string().min(15, 'Solution architecture must be at least 15 characters'),
  studentInventors: z.array(StudentInventorInputSchema).min(1, 'At least one student inventor is required'),
  facultyMentor: FacultyMentorInputSchema,
  tags: z.array(z.string().min(1)).min(1, 'At least one tag is required'),
  sdgAlignments: z.array(z.string()).default([]),
  metrics: z.string().min(2, 'Empirical metrics are required'),
  featured: z.boolean().default(false),
  prototypeSpecs: z.string().optional(),
  prototypeImageUrl: z.string().optional(),
  billOfMaterials: z.array(BOMItemSchema).optional().default([]),
  status: z.enum(['Draft', 'Pending Review', 'Approved']).default('Pending Review'),
});

export const ProjectUpdateInputSchema = ProjectSubmissionInputSchema.extend({
  projectId: z.string().min(1, 'Project ID is required'),
});

export const ProjectReviewInputSchema = z.object({
  projectId: z.string().min(1, 'Project ID is required'),
  action: z.enum(['APPROVE', 'REJECT', 'REQUEST_REVISIONS']),
  reviewNotes: z.string().optional(),
  remarks: z.string().optional(),
});

export const EnterpriseUpdateInputSchema = z.object({
  campusId: CanonicalCampusSlugSchema,
  companyName: z.string().min(2, 'Company name is required'),
  brandTagline: z.string().min(3, 'Tagline is required'),
  philosophy: z.string().min(10, 'Mission/Philosophy must be at least 10 characters'),
  foundingYear: z.number().int().min(2000).max(2030),
  status: z.enum(['Active', 'Incubating', 'Scaling']),
  accentTheme: z.enum(['indigo', 'amber', 'emerald', 'gold']),
  executiveTeam: z.array(StudentLeaderSchema).min(1, 'At least one student executive is required'),
  products: z.array(EnterpriseProductSchema).min(1, 'At least one registered product is required'),
  metrics: z.object({
    unitsOrOrders: z.string().optional(),
    beneficiariesOrReach: z.string().min(1, 'Reach metric is required'),
    sustainabilityScore: z.string().min(1, 'Sustainability score is required'),
    incubationStage: z.string().min(1, 'Incubation stage is required'),
  }),
});

export const GallerySubmissionInputSchema = z.object({
  campusSlug: CanonicalCampusSlugSchema,
  title: z.string().min(3, 'Moment title must be at least 3 characters'),
  caption: z.string().min(10, 'Caption must be at least 10 characters'),
  image: z.string().min(3, 'Image URL or path is required'),
  date: z.string().min(2, 'Session / date is required'),
  studentFocus: z.string().min(3, 'Student focus area is required'),
  tags: z.array(z.string().min(1)).min(1, 'At least one tag is required'),
  status: z.enum(['Draft', 'Pending Review', 'Approved']).default('Pending Review'),
});

export const GalleryReviewInputSchema = z.object({
  momentId: z.string().min(1, 'Moment ID is required'),
  action: z.enum(['APPROVE', 'REJECT']),
  reviewNotes: z.string().optional(),
  remarks: z.string().optional(),
});

export const DeanSealSchema = z.object({
  sealedBy: z.literal('Mr. Vishal Sanwatsar'),
  sealedAt: z.string(),
  remarks: z.string(),
  auditSignature: z.string(),
});
