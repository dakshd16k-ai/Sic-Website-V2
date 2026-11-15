/**
 * Portable Lazy-Slug Engine for Choithram School Innovation Council (SIC) Platform
 * 
 * Guarantees zero routing breaks across environments, domains, sub-paths,
 * or machine transfers by resolving canonical campus slugs and all their
 * colloquial/shorthand aliases case-insensitively.
 */

export const CANONICAL_CAMPUS_SLUGS = [
  'manik-bagh',
  'north-campus',
  'international',
  'tirathbai-kalachand',
] as const;

export type CanonicalCampusSlug = (typeof CANONICAL_CAMPUS_SLUGS)[number];

export interface CampusMetadataBrief {
  canonicalSlug: CanonicalCampusSlug;
  displayName: string;
  shortCode: string;
  schoolType: string;
  establishedYear: number;
  officialLogo: string;
}

export const CAMPUS_OFFICIAL_LOGOS: Record<CanonicalCampusSlug, string> = {
  'manik-bagh': '/assets/logos/logo-manik-bagh.png',
  'north-campus': '/assets/logos/logo-north-campus.jpg',
  'international': '/assets/logos/logo-international.png',
  'tirathbai-kalachand': '/assets/logos/logo-tks.png',
};

export const CAMPUS_BRIEFS: Record<CanonicalCampusSlug, CampusMetadataBrief> = {
  'manik-bagh': {
    canonicalSlug: 'manik-bagh',
    displayName: 'Choithram School, Manik Bagh',
    shortCode: 'MB',
    schoolType: 'CBSE Flagship Senior Secondary',
    establishedYear: 1972,
    officialLogo: '/assets/logos/logo-manik-bagh.png',
  },
  'north-campus': {
    canonicalSlug: 'north-campus',
    displayName: 'Choithram School, North Campus (Nipania)',
    shortCode: 'NC',
    schoolType: 'CBSE Senior Secondary',
    establishedYear: 2004,
    officialLogo: '/assets/logos/logo-north-campus.jpg',
  },
  'international': {
    canonicalSlug: 'international',
    displayName: 'Choithram International',
    shortCode: 'CI',
    schoolType: 'IB World School (PYP, MYP, DP)',
    establishedYear: 2004,
    officialLogo: '/assets/logos/logo-international.png',
  },
  'tirathbai-kalachand': {
    canonicalSlug: 'tirathbai-kalachand',
    displayName: 'Tirathbai Kalachand School',
    shortCode: 'TK',
    schoolType: 'Innovative Community Secondary',
    establishedYear: 1980,
    officialLogo: '/assets/logos/logo-tks.png',
  },
};

/**
 * Normalization helper: strips URL schemes/domains, converts slashes/underscores to hyphens,
 * collapses consecutive hyphens, and cleans edge characters.
 */
export function normalizeSlug(rawInput: string): string {
  if (!rawInput) return '';

  let cleaned = rawInput.trim();

  // If input is a URL, extract the path component
  if (cleaned.includes('://')) {
    try {
      const parsed = new URL(cleaned);
      cleaned = parsed.pathname;
    } catch {
      cleaned = cleaned.replace(/^https?:\/\/[^/]+/i, '');
    }
  }

  return cleaned
    .toLowerCase()
    // Convert slashes, backslashes, underscores, and whitespace into hyphens
    .replace(/[/\\_\s]+/g, '-')
    // Strip leading and trailing hyphens
    .replace(/^-+|-+$/g, '')
    // Remove characters that are not alphanumeric or hyphens
    .replace(/[^a-z0-9-]/g, '')
    // Collapse consecutive hyphens
    .replace(/-+/g, '-');
}

/**
 * Resilient alias dictionary mapping colloquial names, campus codes, transliterations,
 * and legacy route paths to the authoritative canonical slug.
 */
const ALIAS_MAP: Record<string, CanonicalCampusSlug> = {
  // ─── 1. Manik Bagh ───
  'manik-bagh': 'manik-bagh',
  'manikbagh': 'manik-bagh',
  'mb': 'manik-bagh',
  'manik-bagh-indore': 'manik-bagh',
  'manikbaghindore': 'manik-bagh',
  'choithram-manik-bagh': 'manik-bagh',
  'choithram-mb': 'manik-bagh',
  'choithram-manikbagh': 'manik-bagh',
  'choithram-school-manik-bagh': 'manik-bagh',
  'choithram-school-manikbagh': 'manik-bagh',
  'school-manik-bagh': 'manik-bagh',
  'campus-01': 'manik-bagh',
  'campus-1': 'manik-bagh',
  'school-1': 'manik-bagh',
  'school-01': 'manik-bagh',

  // ─── 2. North Campus / Nipania ───
  'north-campus': 'north-campus',
  'northcampus': 'north-campus',
  'nipania': 'north-campus',
  'nc': 'north-campus',
  'choithram-nipania': 'north-campus',
  'choithram-north-campus': 'north-campus',
  'choithram-northcampus': 'north-campus',
  'north-campus-nipania': 'north-campus',
  'northcampus-nipania': 'north-campus',
  'northcampusnipania': 'north-campus',
  'north-nipania': 'north-campus',
  'nipania-campus': 'north-campus',
  'choithram-north-campus-nipania': 'north-campus',
  'choithram-northcampus-nipania': 'north-campus',
  'choithram-school-north-campus': 'north-campus',
  'choithram-school-nipania': 'north-campus',
  'school-north-campus': 'north-campus',
  'school-nipania': 'north-campus',
  'campus-02': 'north-campus',
  'campus-2': 'north-campus',
  'school-2': 'north-campus',
  'school-02': 'north-campus',

  // ─── 3. Choithram International ───
  'international': 'international',
  'choithram-international': 'international',
  'choithraminternational': 'international',
  'ci': 'international',
  'choithram-intl': 'international',
  'intl': 'international',
  'choithram-ib': 'international',
  'ib-school': 'international',
  'choithram-school-international': 'international',
  'school-international': 'international',
  'campus-03': 'international',
  'campus-3': 'international',
  'school-3': 'international',
  'school-03': 'international',

  // ─── 4. Tirathbai Kalachand (Supports both Tirathbai & Tirthbhai transliterations) ───
  'tirathbai-kalachand': 'tirathbai-kalachand',
  'tirathbai': 'tirathbai-kalachand',
  'kalachand': 'tirathbai-kalachand',
  'tk': 'tirathbai-kalachand',
  'tks': 'tirathbai-kalachand',
  'tirath-bai': 'tirathbai-kalachand',
  'tirathbaikalachand': 'tirathbai-kalachand',
  'tirathbai-kalachand-school': 'tirathbai-kalachand',
  'tirath-kalachand': 'tirathbai-kalachand',
  'tirthbhai': 'tirathbai-kalachand',
  'tirthbhai-kalachand': 'tirathbai-kalachand',
  'tirthbhaikalachand': 'tirathbai-kalachand',
  'tirth-bhai': 'tirathbai-kalachand',
  'tirthbai': 'tirathbai-kalachand',
  'tirathbhai': 'tirathbai-kalachand',
  'tirth-kalachand': 'tirathbai-kalachand',
  'tirthbhai-kalachand-school': 'tirathbai-kalachand',
  'choithram-tirathbai': 'tirathbai-kalachand',
  'choithram-tirthbhai': 'tirathbai-kalachand',
  'choithram-tirathbai-kalachand': 'tirathbai-kalachand',
  'choithram-tirthbhai-kalachand': 'tirathbai-kalachand',
  'school-tirathbai': 'tirathbai-kalachand',
  'school-tirthbhai': 'tirathbai-kalachand',
  'campus-04': 'tirathbai-kalachand',
  'campus-4': 'tirathbai-kalachand',
  'school-4': 'tirathbai-kalachand',
  'school-04': 'tirathbai-kalachand',
};

/**
 * Resolves any slug, alias, shorthand, or full path (e.g. 'nipania', 'MB', 'ci',
 * 'tirthbhai kalachand', 'choithram northcampus/nipania') to its authoritative CanonicalCampusSlug.
 * Returns null if no match is found.
 */
export function resolveCampusSlug(input: string): CanonicalCampusSlug | null {
  const normalized = normalizeSlug(input);
  if (!normalized) return null;

  // 1. Direct alias or canonical match
  if (normalized in ALIAS_MAP) {
    return ALIAS_MAP[normalized];
  }

  // 2. Progressively strip common institutional prefixes (e.g. 'choithram-', 'school-', 'campus-', 'indore-')
  let stripped = normalized;
  let prev = '';
  while (stripped !== prev) {
    prev = stripped;
    stripped = stripped.replace(/^(choithram|school|campus|indore)-+/, '');
    if (stripped in ALIAS_MAP) {
      return ALIAS_MAP[stripped];
    }
  }

  // 3. Sub-segment matching for nested paths (e.g. 'routes-campus-nipania' -> extracts 'nipania')
  const segments = normalized.split('-');
  for (let i = 0; i < segments.length; i++) {
    const candidate = segments.slice(i).join('-');
    if (candidate in ALIAS_MAP) {
      return ALIAS_MAP[candidate];
    }
  }

  return null;
}

/**
 * Determines whether a given string is strictly a canonical slug.
 */
export function isCanonicalSlug(slug: string): slug is CanonicalCampusSlug {
  return CANONICAL_CAMPUS_SLUGS.includes(slug as CanonicalCampusSlug);
}

/**
 * Returns all canonical campus slugs in official order.
 */
export function getAllCampusSlugs(): CanonicalCampusSlug[] {
  return [...CANONICAL_CAMPUS_SLUGS];
}

/**
 * Computes the environment-agnostic relative routing path for a campus.
 * Defaults to `/campus/${canonicalSlug}`.
 */
export function getCampusUrl(slugOrAlias: string): string {
  const resolved = resolveCampusSlug(slugOrAlias);
  if (!resolved) {
    return '/#campuses';
  }
  return `/campus/${resolved}`;
}

/**
 * Obtains metadata brief for a campus by any alias.
 */
export function getCampusBrief(slugOrAlias: string): CampusMetadataBrief | null {
  const resolved = resolveCampusSlug(slugOrAlias);
  if (!resolved) return null;
  return CAMPUS_BRIEFS[resolved];
}
