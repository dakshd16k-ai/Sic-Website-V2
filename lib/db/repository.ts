import { resolveCampusSlug, CanonicalCampusSlug } from '../slugs';
import {
  APEX_LEADERSHIP,
  CAMPUSES_DATA,
  MASTER_INNOVATION_WALL_PROJECTS,
  INNOVERSE_CONFIG,
  SIC_EVENTS,
} from './seed';
import {
  ApexLeader,
  CampusProfile,
  CampusEnterprise,
  InnovationProject,
  InnoVerseConfig,
  SICEvent,
} from '../types';
import {
  getApprovedPortalProjects,
  getEffectiveCampusEnterprise,
} from './portalStore';

/**
 * Returns all Apex leaders of the School Innovation Council.
 */
export function getApexLeadership(): ApexLeader[] {
  return [...APEX_LEADERSHIP];
}

/**
 * Returns the universal Dean of SIC: Mr. Vishal Sanwatsar.
 * Guarantees that across all 4 schools, Dean Vishal Sanwatsar is returned as the single constant dignitary.
 */
export function getUniversalDean(): ApexLeader {
  const dean = APEX_LEADERSHIP.find((l) => l.roleCategory === 'Universal Dean');
  if (!dean) {
    throw new Error('Universal Dean Mr. Vishal Sanwatsar is not registered in the Apex Leadership registry.');
  }
  return dean;
}

/**
 * Returns all four campus profiles, dynamically hydrated with live campus enterprise updates from the portal.
 */
export function getCampuses(): CampusProfile[] {
  return CAMPUSES_DATA.map((c) => ({
    ...c,
    enterprise: getEffectiveCampusEnterprise(c.canonicalSlug),
  }));
}

/**
 * Resolves a campus profile using the portable lazy-slug engine.
 * Accepts canonical slugs, shorthand abbreviations (e.g. 'mb', 'nc', 'ci', 'tk'),
 * or alternate aliases (e.g. 'nipania', 'tirathbai').
 */
export function getCampusBySlug(slugOrAlias: string): CampusProfile | null {
  const canonical = resolveCampusSlug(slugOrAlias);
  if (!canonical) return null;
  const campus = CAMPUSES_DATA.find((c) => c.canonicalSlug === canonical);
  if (!campus) return null;
  return {
    ...campus,
    enterprise: getEffectiveCampusEnterprise(canonical),
  };
}

/**
 * Returns the distinct student-run enterprise for a campus by any slug or alias.
 */
export function getEnterpriseByCampus(slugOrAlias: string): CampusEnterprise | null {
  const campus = getCampusBySlug(slugOrAlias);
  return campus ? campus.enterprise : null;
}

/**
 * Queries the Master Innovation Wall project registry with optional filters.
 * Seamlessly integrates approved submissions from the decentralized contributor portal.
 */
export function getProjects(options?: {
  campusId?: string;
  cell?: string;
  stage?: string;
  query?: string;
  featured?: boolean;
}): InnovationProject[] {
  let approvedPortalProjects: InnovationProject[] = [];
  try {
    approvedPortalProjects = getApprovedPortalProjects();
  } catch {
    approvedPortalProjects = [];
  }

  let results: InnovationProject[] = [...MASTER_INNOVATION_WALL_PROJECTS, ...approvedPortalProjects];

  if (!options) return results;

  if (options.campusId && options.campusId !== 'all') {
    const resolved = resolveCampusSlug(options.campusId);
    if (resolved) {
      results = results.filter((p) => p.campusId === resolved);
    }
  }

  if (options.cell && options.cell !== 'all') {
    results = results.filter((p) => p.cell === options.cell);
  }

  if (options.stage && options.stage !== 'all') {
    results = results.filter((p) => p.stage === options.stage);
  }

  if (options.featured !== undefined) {
    results = results.filter((p) => p.featured === options.featured);
  }

  if (options.query && options.query.trim() !== '') {
    const q = options.query.toLowerCase().trim();
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.studentInventors.some((inv) => inv.name.toLowerCase().includes(q))
    );
  }

  return results;
}

/**
 * Gets a single project by its unique slug, checking both seed projects and portal approved submissions.
 */
export function getProjectBySlug(slug: string): InnovationProject | null {
  const normalized = slug.trim().toLowerCase();
  const seedMatch = MASTER_INNOVATION_WALL_PROJECTS.find((p) => p.slug === normalized);
  if (seedMatch) return seedMatch;

  try {
    const approvedPortalProjects = getApprovedPortalProjects();
    return approvedPortalProjects.find((p) => p.slug === normalized) || null;
  } catch {
    return null;
  }
}

/**
 * Returns the InnoVerse flagship annual consortium competition configuration.
 */
export function getInnoVerseConfig(): InnoVerseConfig {
  return INNOVERSE_CONFIG;
}

/**
 * Returns events filtered optionally by campus.
 */
export function getEvents(options?: { campusId?: string }): SICEvent[] {
  let list = [...SIC_EVENTS];
  if (options?.campusId && options.campusId !== 'all') {
    const resolved = resolveCampusSlug(options.campusId);
    if (resolved) {
      list = list.filter((e) => e.campusId === 'all' || e.campusId === resolved);
    }
  }
  return list;
}

/**
 * Computes aggregated consortium metrics across all four institutions.
 */
export function getConsortiumStats() {
  const campuses = getCampuses();
  const totalProjects = getProjects().length;
  const totalInnovators = campuses.reduce((sum, c) => sum + c.stats.studentInnovators, 0);
  const totalMentors = campuses.reduce((sum, c) => sum + c.stats.mentors, 0);
  const totalPatentsOrPrototypes = campuses.reduce((sum, c) => sum + c.stats.patentsOrPrototypes, 0);

  return {
    campusCount: campuses.length,
    activeCellsCount: 3, // I-Cell, E-Cell, Good Earth
    totalProjects,
    totalInnovators,
    totalMentors,
    totalPatentsOrPrototypes,
    apexDeanName: 'Mr. Vishal Sanwatsar',
  };
}
