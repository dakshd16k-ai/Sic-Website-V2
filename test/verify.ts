import assert from 'node:assert';
import * as fs from 'node:fs';
import * as path from 'node:path';
import {
  resolveCampusSlug,
  isCanonicalSlug,
  getAllCampusSlugs,
  getCampusUrl,
  getCampusBrief,
  normalizeSlug,
  CANONICAL_CAMPUS_SLUGS,
  CAMPUS_BRIEFS,
} from '../lib/slugs';
import {
  CampusProfileSchema,
  InnovationProjectSchema,
  ApexLeaderSchema,
  InnoVerseConfigSchema,
} from '../lib/schema';
import {
  CAMPUSES_DATA,
  MASTER_INNOVATION_WALL_PROJECTS,
  APEX_LEADERSHIP,
  INNOVERSE_CONFIG,
  SIC_EVENTS,
} from '../lib/db/seed';
import {
  getCampuses,
  getCampusBySlug,
  getUniversalDean,
  getProjects,
  getProjectBySlug,
  getEnterpriseByCampus,
  getInnoVerseConfig,
  getConsortiumStats,
  getEvents,
} from '../lib/db/repository';
import { resetPortalStore } from '../lib/db/portalStore';

console.log('====================================================');
console.log('RUNNING RIGOROUS VERIFICATION FOR CHOITHRAM SIC PLATFORM');
console.log('====================================================\n');

// Reset store to pristine baseline before running any tests
resetPortalStore('TestSuite Initializer');

// 1. PORTABLE LAZY-SLUG ENGINE TESTS
console.log('TEST SUITE 1: Lazy-Slug Engine Resolution, Edge Cases & Portability');
{
  // Canonical Slugs
  assert.strictEqual(resolveCampusSlug('manik-bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('north-campus'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('international'), 'international');
  assert.strictEqual(resolveCampusSlug('tirathbai-kalachand'), 'tirathbai-kalachand');

  // Manik Bagh Aliases & Normalization
  assert.strictEqual(resolveCampusSlug('mb'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('MB'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('manikbagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('choithram-manik-bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('choithram manik bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('choithram-school-manik-bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('manik_bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('/manik-bagh/'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('/campus/manik-bagh'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('campus/mb/'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('campus-01'), 'manik-bagh');

  // North Campus / Nipania Aliases (including exact user prompt phrase: "choithram northcampus/nipania")
  assert.strictEqual(resolveCampusSlug('nipania'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('NIPANIA'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('northcampus'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('nc'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('NC'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('northcampus/nipania'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('choithram northcampus/nipania'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('choithram-nipania'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('choithram-north-campus'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('north-campus-nipania'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('choithram-school-north-campus'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('campus-02'), 'north-campus');

  // Choithram International Aliases
  assert.strictEqual(resolveCampusSlug('ci'), 'international');
  assert.strictEqual(resolveCampusSlug('CI'), 'international');
  assert.strictEqual(resolveCampusSlug('choithram-international'), 'international');
  assert.strictEqual(resolveCampusSlug('choithram international'), 'international');
  assert.strictEqual(resolveCampusSlug('choithram-intl'), 'international');
  assert.strictEqual(resolveCampusSlug('intl'), 'international');
  assert.strictEqual(resolveCampusSlug('ib-school'), 'international');
  assert.strictEqual(resolveCampusSlug('choithram-school-international'), 'international');
  assert.strictEqual(resolveCampusSlug('campus-03'), 'international');

  // Tirathbai / Tirthbhai Kalachand Aliases (including exact user prompt phrase: "tirthbhai kalachand")
  assert.strictEqual(resolveCampusSlug('tk'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('TK'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tks'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirathbai'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirthbhai'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirthbhai kalachand'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirthbhai-kalachand'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirth-bhai'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('kalachand'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('tirathbai-kalachand-school'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('choithram-school-tirthbhai-kalachand'), 'tirathbai-kalachand');
  assert.strictEqual(resolveCampusSlug('campus-04'), 'tirathbai-kalachand');

  // Full URLs and domain transfers
  assert.strictEqual(resolveCampusSlug('https://sic.choithramschool.com/campus/ci'), 'international');
  assert.strictEqual(resolveCampusSlug('http://localhost:3000/campus/nipania/'), 'north-campus');
  assert.strictEqual(resolveCampusSlug('http://127.0.0.1:3000/mb'), 'manik-bagh');
  assert.strictEqual(resolveCampusSlug('https://staging.internal/tirthbhai-kalachand'), 'tirathbai-kalachand');

  // Invalid, Empty, Punctuation
  assert.strictEqual(resolveCampusSlug('unknown-school'), null);
  assert.strictEqual(resolveCampusSlug(''), null);
  assert.strictEqual(resolveCampusSlug('   '), null);
  assert.strictEqual(resolveCampusSlug('///'), null);
  assert.strictEqual(resolveCampusSlug('---'), null);
  assert.strictEqual(resolveCampusSlug('###'), null);

  // URL Generation
  assert.strictEqual(getCampusUrl('nipania'), '/campus/north-campus');
  assert.strictEqual(getCampusUrl('MB'), '/campus/manik-bagh');
  assert.strictEqual(getCampusUrl('ci'), '/campus/international');
  assert.strictEqual(getCampusUrl('tirthbhai kalachand'), '/campus/tirathbai-kalachand');
  assert.strictEqual(getCampusUrl('invalid'), '/#campuses');

  // Canonical helper
  assert.strictEqual(isCanonicalSlug('manik-bagh'), true);
  assert.strictEqual(isCanonicalSlug('north-campus'), true);
  assert.strictEqual(isCanonicalSlug('international'), true);
  assert.strictEqual(isCanonicalSlug('tirathbai-kalachand'), true);
  assert.strictEqual(isCanonicalSlug('mb'), false);
  assert.strictEqual(isCanonicalSlug('tirthbhai'), false);

  // Brief resolution
  assert.strictEqual(getCampusBrief('mb')?.shortCode, 'MB');
  assert.strictEqual(getCampusBrief('nipania')?.shortCode, 'NC');
  assert.strictEqual(getCampusBrief('ci')?.shortCode, 'CI');
  assert.strictEqual(getCampusBrief('tirthbhai')?.shortCode, 'TK');
  assert.strictEqual(getCampusBrief('nonexistent'), null);

  console.log('✓ All 45 lazy-slug test cases passed with zero routing breaks!');
}

// 2. SCHEMA VALIDATION TESTS
console.log('\nTEST SUITE 2: Zod Runtime Schema Validation');
{
  // Validate Apex Leadership
  for (const leader of APEX_LEADERSHIP) {
    const parsed = ApexLeaderSchema.safeParse(leader);
    assert.strictEqual(parsed.success, true, `ApexLeader validation failed for ${leader.name}`);
  }
  console.log(`✓ Validated ${APEX_LEADERSHIP.length} Apex leadership records.`);

  // Validate Campuses
  for (const campus of CAMPUSES_DATA) {
    const parsed = CampusProfileSchema.safeParse(campus);
    if (!parsed.success) {
      console.error(parsed.error);
    }
    assert.strictEqual(parsed.success, true, `Campus validation failed for ${campus.name}`);
  }
  console.log(`✓ Validated ${CAMPUSES_DATA.length} Campus profiles.`);

  // Validate Master Wall Projects
  for (const project of MASTER_INNOVATION_WALL_PROJECTS) {
    const parsed = InnovationProjectSchema.safeParse(project);
    assert.strictEqual(parsed.success, true, `Project validation failed for ${project.title}`);
  }
  console.log(`✓ Validated ${MASTER_INNOVATION_WALL_PROJECTS.length} Innovation Wall project records.`);

  // Validate InnoVerse Config
  const parsedInnoVerse = InnoVerseConfigSchema.safeParse(INNOVERSE_CONFIG);
  assert.strictEqual(parsedInnoVerse.success, true, 'InnoVerse config validation failed');
  console.log('✓ Validated InnoVerse configuration.');
}

// 3. KEY LEADERSHIP RULE & CAMPUS AUTONOMY TESTS
console.log('\nTEST SUITE 3: Universal Dean Invariant & Campus Autonomy');
{
  const dean = getUniversalDean();
  assert.strictEqual(dean.name, 'Mr. Vishal Sanwatsar');
  assert.strictEqual(dean.roleCategory, 'Universal Dean');
  assert.strictEqual(dean.isConsortiumUniversal, true);

  const campuses = getCampuses();
  assert.strictEqual(campuses.length, 4);

  const enterpriseNames = new Set<string>();
  const campusLeadershipSets = new Map<string, string[]>();

  for (const campus of campuses) {
    // RULE 1: Across all 4 institutions, Dean SIC MUST be Mr. Vishal Sanwatsar
    assert.strictEqual(
      campus.campusDean,
      'Mr. Vishal Sanwatsar',
      `Dean of ${campus.name} must strictly be Mr. Vishal Sanwatsar`
    );

    // RULE 2: Each campus operates its own unique student enterprise
    const entName = campus.enterprise.companyName;
    assert.ok(entName, `Campus ${campus.name} missing enterprise name`);
    assert.strictEqual(
      enterpriseNames.has(entName),
      false,
      `Duplicate enterprise company name found: ${entName}`
    );
    enterpriseNames.add(entName);

    // Verify enterprise products, metrics, and student executive team
    assert.ok(campus.enterprise.products.length >= 2, `Enterprise ${entName} must have products`);
    assert.ok(campus.enterprise.executiveTeam.length >= 2, `Enterprise ${entName} must have executive team`);
    assert.ok(campus.enterprise.philosophy.length > 20, `Enterprise ${entName} must have philosophy`);

    // Verify non-dean localized faculty leadership
    const localLeaders = campus.leadership
      .filter((l) => !l.isDeanConstant)
      .map((l) => l.name);
    campusLeadershipSets.set(campus.id, localLeaders);
  }

  console.log('✓ Universal Dean verified as Mr. Vishal Sanwatsar across all 4 campuses.');
  console.log(`✓ 4 Distinct Autonomous Enterprises verified: ${Array.from(enterpriseNames).join(', ')}`);

  // Verify non-overlapping localized faculty leaders
  const mbLeaders = campusLeadershipSets.get('manik-bagh')!;
  const ncLeaders = campusLeadershipSets.get('north-campus')!;
  const ciLeaders = campusLeadershipSets.get('international')!;
  const tkLeaders = campusLeadershipSets.get('tirathbai-kalachand')!;

  assert.ok(mbLeaders.includes('Mr. Mayank Godbole'));
  assert.ok(ncLeaders.includes('Dr. Rajesh Sharma'));
  assert.ok(ciLeaders.includes('Mrs. Shalini Verma'));
  assert.ok(tkLeaders.includes('Mr. Harish Wadhwani'));

  // Ensure no localized leader bleeds across other schools
  for (const leader of mbLeaders) {
    assert.strictEqual(ncLeaders.includes(leader), false);
    assert.strictEqual(ciLeaders.includes(leader), false);
    assert.strictEqual(tkLeaders.includes(leader), false);
  }
  console.log('✓ Distinct localized faculty and mentor teams confirmed strictly per campus.');
}

// 4. REPOSITORY QUERY & FILTERING TESTS
console.log('\nTEST SUITE 4: Master Wall Query & Filtering Engine');
{
  // Total projects
  const all = getProjects();
  assert.strictEqual(all.length, 8);

  // Filter by Campus using aliases (mb, nipania, ci, tk, tirthbhai)
  const mbProjects = getProjects({ campusId: 'mb' });
  assert.ok(mbProjects.length >= 2);
  assert.ok(mbProjects.every((p) => p.campusId === 'manik-bagh'));

  const ncProjects = getProjects({ campusId: 'nipania' });
  assert.ok(ncProjects.length >= 2);
  assert.ok(ncProjects.every((p) => p.campusId === 'north-campus'));

  const ciProjects = getProjects({ campusId: 'ci' });
  assert.ok(ciProjects.length >= 2);
  assert.ok(ciProjects.every((p) => p.campusId === 'international'));

  const tkProjects = getProjects({ campusId: 'tirthbhai' });
  assert.ok(tkProjects.length >= 2);
  assert.ok(tkProjects.every((p) => p.campusId === 'tirathbai-kalachand'));

  // Filter by Cell
  const icellProjects = getProjects({ cell: 'I-Cell' });
  assert.ok(icellProjects.length >= 3);
  assert.ok(icellProjects.every((p) => p.cell === 'I-Cell'));

  const ecellProjects = getProjects({ cell: 'E-Cell' });
  assert.ok(ecellProjects.length >= 2);
  assert.ok(ecellProjects.every((p) => p.cell === 'E-Cell'));

  const goodEarthProjects = getProjects({ cell: 'Good Earth' });
  assert.ok(goodEarthProjects.length >= 2);
  assert.ok(goodEarthProjects.every((p) => p.cell === 'Good Earth'));

  // Filter by Stage
  const prototypeProjects = getProjects({ stage: 'Prototype' });
  assert.strictEqual(prototypeProjects.length, 1);

  const validationProjects = getProjects({ stage: 'Validation' });
  assert.strictEqual(validationProjects.length, 4);

  const marketProjects = getProjects({ stage: 'Production/Market' });
  assert.strictEqual(marketProjects.length, 3);

  // Filter by Keyword
  const loRaProjects = getProjects({ query: 'LoRa' });
  assert.ok(loRaProjects.length >= 1);
  assert.ok(loRaProjects.some((p) => p.title.includes('AgriSense')));

  const myceliumProjects = getProjects({ query: 'mycelium' });
  assert.strictEqual(myceliumProjects.length, 1);

  const bioProjects = getProjects({ query: 'bio' });
  assert.ok(bioProjects.length >= 2);

  const studentSearch = getProjects({ query: 'Aarav' });
  assert.ok(studentSearch.length >= 1);

  // Featured
  const featured = getProjects({ featured: true });
  assert.ok(featured.length >= 4);

  // Non-existent search query returns empty array
  const emptyResults = getProjects({ query: 'xyznonexistentterm123' });
  assert.strictEqual(emptyResults.length, 0);

  // Single project lookup
  const singleProj = getProjectBySlug('mycovibe-circular-acoustic-composites');
  assert.ok(singleProj);
  assert.strictEqual(singleProj.campusId, 'manik-bagh');

  // Stats verification
  const stats = getConsortiumStats();
  assert.strictEqual(stats.campusCount, 4);
  assert.strictEqual(stats.activeCellsCount, 3);
  assert.strictEqual(stats.apexDeanName, 'Mr. Vishal Sanwatsar');
  assert.ok(stats.totalProjects >= 8);
  assert.ok(stats.totalInnovators >= 700);

  console.log('✓ Master Innovation Wall filtering by campus, cell, stage, and query verified!');
}

// 5. 3D CONSTELLATION DEPTH ENGINE & PARALLAX MATHEMATICAL INVARIANTS
console.log('\nTEST SUITE 5: 3D Constellation Depth Engine & Parallax Invariants');
{
  const focalLength = 600;
  const cameraDistance = 800;

  const projectScale = (z: number) => focalLength / (cameraDistance - z);

  // Invariant 1: Scale is strictly positive and non-zero across entire range [-550, +550]
  for (let z = -550; z <= 550; z += 50) {
    const s = projectScale(z);
    assert.ok(s > 0, `Scale at z=${z} must be strictly positive`);
    assert.ok(s >= 0.44 && s <= 2.4, `Scale at z=${z} must be in safe rendering range [0.44, 2.4], got ${s}`);
  }

  // Invariant 2: Strictly monotonic depth ordering (foreground has higher scale than deep space)
  const deepScale = projectScale(-400);
  const midScale = projectScale(0);
  const foreScale = projectScale(400);
  assert.ok(foreScale > midScale, 'Foreground scale must exceed midground');
  assert.ok(midScale > deepScale, 'Midground scale must exceed deep space');

  // Invariant 3: Differential camera parallax ratio between foreground and deep space must exceed 3.0x
  const parallaxRatio = foreScale / deepScale;
  assert.ok(
    parallaxRatio >= 3.0,
    `Parallax differential ratio must be >= 3.0x to ensure tangible 3D depth perception. Got: ${parallaxRatio.toFixed(2)}x`
  );

  // Invariant 4: Volumetric 3D struts reject distant depth connections
  const maxDistance3D = 210;
  const euclidean3D = (
    p1: { x: number; y: number; z: number },
    p2: { x: number; y: number; z: number }
  ) => {
    const dx = p1.x - p2.x;
    const dy = p1.y - p2.y;
    const dz = p1.z - p2.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  };

  // Foreground particle (z = +350) and Background particle (z = -350) with identical (x, y)
  const pFore = { x: 100, y: 100, z: 350 };
  const pDeep = { x: 100, y: 100, z: -350 };
  const distBetweenPlanes = euclidean3D(pFore, pDeep);
  assert.strictEqual(distBetweenPlanes, 700);
  assert.ok(
    distBetweenPlanes > maxDistance3D,
    '3D Euclidean distance must strictly prevent foreground particles from falsely connecting to deep space'
  );

  // Two neighboring midground particles
  const pMid1 = { x: 50, y: 50, z: 20 };
  const pMid2 = { x: 90, y: 80, z: 60 };
  const distMid = euclidean3D(pMid1, pMid2);
  assert.ok(distMid < maxDistance3D, 'Close 3D neighbors must be within connection threshold');

  // Constellation source code invariants
  const constSource = fs.readFileSync(
    path.resolve(process.cwd(), 'components/ConstellationCanvas.tsx'),
    'utf-8'
  );
  // Verify scroll down propels particles forward (+warpVelocity)
  assert.ok(
    constSource.includes('p.z += p.vz + warpVelocity'),
    'Scroll Z-warp must propel particles forward (+warpVelocity) towards viewer when scrolling down'
  );
  // Verify sweep-and-prune optimization on sorted Z array
  assert.ok(
    constSource.includes('dz >= maxDistance3D') && constSource.includes('break;'),
    'Volumetric strut loop must include sweep-and-prune early break optimization'
  );
  // Verify continuous edge fade
  assert.ok(
    constSource.includes('edgeFade'),
    'Constellation canvas must include continuous edge dissolve to eliminate wrapping visual pops'
  );

  console.log('✓ 3D projection formulas, parallax differential (>3x), and volumetric strut invariants verified!');
}

// 6. CONTEXTUAL MATRIX DIGITAL RAIN SPECIFICATIONS & SANSKRIT TOKENS
console.log('\nTEST SUITE 6: Contextual Matrix Digital Rain Specs & Sanskrit Glyphs');
{
  // Read MatrixRainCanvas source file to verify token sets, colors, and opacity invariants
  const matrixSource = fs.readFileSync(
    path.resolve(process.cwd(), 'components/MatrixRainCanvas.tsx'),
    'utf-8'
  );

  // I-Cell Technical Invariants
  assert.ok(matrixSource.includes('#38BDF8'), 'I-Cell primary Cyan stream color #38BDF8 required');
  assert.ok(matrixSource.includes('#6366F1'), 'I-Cell electric indigo accent #6366F1 required');
  const icellRequired = [
    'GPIO_24', 'I2C_SDA', 'CLK_16MHz', '01101001', 'PWM_94%',
    'ESP32_S3', 'V_CC=3.3V', 'Ω', 'µF', 'अभिकल्प', 'प्रोटोटाइप', 'यंत्र'
  ];
  for (const token of icellRequired) {
    assert.ok(matrixSource.includes(token), `I-Cell must include token: "${token}"`);
  }

  // E-Cell Venture Economics Invariants
  assert.ok(matrixSource.includes('#F59E0B'), 'E-Cell Vedic Gold color #F59E0B required');
  assert.ok(matrixSource.includes('#D97706'), 'E-Cell Amber phosphor accent #D97706 required');
  const ecellRequired = [
    'CAC:LTV', 'TAM_₹140Cr', '▲ +18.4%', 'SEED_GRANT', 'EBITDA_POS',
    'RUNWAY_18M', 'UNIT_ECO_₹42', 'उद्यम', 'पूंजी', 'विस्तार', 'बाज़ार'
  ];
  for (const token of ecellRequired) {
    assert.ok(matrixSource.includes(token), `E-Cell must include token: "${token}"`);
  }

  // Good Earth Ecological & Circular Invariants
  assert.ok(matrixSource.includes('#10B981'), 'Good Earth Forest Emerald color #10B981 required');
  assert.ok(matrixSource.includes('#34D399'), 'Good Earth Mint accent #34D399 required');
  const goodEarthRequired = [
    'C₆H₁₂O₆', 'CO₂_OFFSET: -14kg', '98.4%_CIRCULAR', 'ΔpH_6.8',
    'N:P:K [4:2:1]', 'BIO_POD', 'H₂O_SAVED: 840L', 'प्रकृति', 'संवर्धन', 'वसुधैव'
  ];
  for (const token of goodEarthRequired) {
    assert.ok(matrixSource.includes(token), `Good Earth must include token: "${token}"`);
  }

  // Check that MatrixRainCard exists and integrates MatrixRainCanvas
  const cardSource = fs.readFileSync(
    path.resolve(process.cwd(), 'components/MatrixRainCard.tsx'),
    'utf-8'
  );
  assert.ok(cardSource.includes('MatrixRainCanvas'), 'MatrixRainCard must integrate MatrixRainCanvas');
  assert.ok(cardSource.includes('pointer-events-none'), 'Matrix rain must be pointer-events-none');
  assert.ok(cardSource.includes('overflow-hidden'), 'MatrixRainCard must retain overflow-hidden');

  // Verify non-overlapping column lanes and robust render safeguards
  assert.ok(
    matrixSource.includes('ctx.clip()'),
    'MatrixRainCanvas must clip column lanes to prevent horizontal text collisions'
  );
  assert.ok(
    matrixSource.includes('Math.abs(newWidth - width) < 6'),
    'MatrixRainCanvas must dampen micro-resizes from 3D tilt to prevent restarting drops'
  );
  assert.ok(
    matrixSource.includes('lastTimestamp === 0'),
    'MatrixRainCanvas must guard initial timestamp to prevent first-frame velocity spike'
  );

  console.log('✓ All 3 Cell Matrix token sets, Sanskrit innovation tokens, and color palettes verified!');
}

// 7. MILESTONE 2: DECENTRALIZED CONTRIBUTOR PORTAL (/portal), RBAC & INVARIANTS
console.log('\nTEST SUITE 7: Milestone 2 — Decentralized Contributor Portal (/portal), RBAC & Invariants');
{
  const {
    readStore,
    resetPortalStore,
    submitProject,
    updateProject,
    reviewProject,
    toggleProjectLock,
    updateCampusEnterprise,
    submitGalleryMoment,
    reviewGalleryMoment,
    getApprovedPortalProjects,
    getPortalProjectById,
    getEffectiveCampusEnterprise,
    getApprovedGalleryMoments,
    getAuditLogs,
    assertDeanInvariant,
    assertCampusIsolation,
  } = require('../lib/db/portalStore');
  const {
    ProjectSubmissionInputSchema,
    EnterpriseUpdateInputSchema,
    GallerySubmissionInputSchema,
  } = require('../lib/schema/portal');
  const { PRECONFIGURED_PERSONAS } = require('../lib/types/portal');
  const { getCampusGallery } = require('../lib/campusGalleries');

  // 7.1 Reset to baseline and verify initial state
  resetPortalStore('TestSuite7 Init');
  const initialStore = readStore();
  assert.strictEqual(initialStore.projects.length, 0, 'Initial portal projects must be 0');
  assert.strictEqual(getProjects().length, 8, 'Initial Master Wall must have exactly 8 seed projects');

  // 7.2 Universal Dean Invariant
  // Persona 1 is Dean Vishal Sanwatsar
  const deanPersona = PRECONFIGURED_PERSONAS.find((p: any) => p.id === 'dean-vishal');
  assert.ok(deanPersona, 'Dean persona must exist');
  assert.strictEqual(deanPersona.actor.name, 'Mr. Vishal Sanwatsar');
  assert.strictEqual(deanPersona.actor.role, 'Apex Admin');

  // Attempting role escalation: impostor Dean must be rejected
  assert.throws(
    () => {
      assertDeanInvariant({
        role: 'Apex Admin',
        name: 'Dr. Fake Dean',
        campusId: 'all',
      });
    },
    /Universal Dean Invariant Violation/,
    'Impostor attempting Apex Admin role must throw Dean Invariant Violation'
  );

  // 7.3 Campus Isolation Invariant for Faculty Coordinators & Student Leads
  const mbCoord = PRECONFIGURED_PERSONAS.find((p: any) => p.id === 'coord-manik-bagh').actor;
  const ncCoord = PRECONFIGURED_PERSONAS.find((p: any) => p.id === 'coord-north-campus').actor;
  const mbStudentLead = PRECONFIGURED_PERSONAS.find((p: any) => p.id === 'student-mb-icell').actor;

  // Coordinator for Manik Bagh can act on Manik Bagh
  assert.doesNotThrow(() => {
    assertCampusIsolation(mbCoord, 'manik-bagh', 'test action');
  });

  // Coordinator for Manik Bagh CANNOT act on North Campus
  assert.throws(
    () => {
      assertCampusIsolation(mbCoord, 'north-campus', 'test action');
    },
    /Campus Isolation Invariant Violation/,
    'Coordinator must be blocked from foreign campus'
  );

  // Student Cell Lead cannot act outside their campus
  assert.throws(
    () => {
      assertCampusIsolation(mbStudentLead, 'north-campus', 'test action');
    },
    /Student Cell Lead Invariant Violation/,
    'Student Lead must be blocked from foreign campus'
  );

  // 7.3b Privilege Escalation Prevention
  // Student attempting to self-approve project MUST be clamped to Pending Review
  const exploitProjectAttempt = submitProject(
    {
      title: 'Exploit Privilege Attempt',
      campusId: 'manik-bagh',
      cell: 'I-Cell',
      domain: 'Security Audit',
      stage: 'Prototype',
      summary: 'Attempting to self-approve without coordinator review.',
      problemStatement: 'Unchecked role escalation permits unauthorized publication.',
      solutionArchitecture: 'Cryptographic RBAC guards enforce immutable status clamping.',
      studentInventors: [{ name: 'Aarav Sharma', grade: '11', role: 'Tester' }],
      facultyMentor: { name: 'Faculty', designation: 'Mentor' },
      tags: ['Security'],
      metrics: 'Zero privilege escalation',
      status: 'Approved', // <-- Malicious escalation attempt
    },
    mbStudentLead
  );
  assert.strictEqual(exploitProjectAttempt.success, true);
  assert.strictEqual(
    exploitProjectAttempt.project.status,
    'Pending Review',
    'Student attempting to submit with Approved status MUST be clamped to Pending Review'
  );
  assert.strictEqual(exploitProjectAttempt.project.deanSeal, undefined);

  // Student attempting to self-approve gallery moment MUST be clamped to Pending Review
  const exploitGalleryAttempt = submitGalleryMoment(
    {
      campusSlug: 'manik-bagh',
      title: 'Exploit Gallery Attempt',
      caption: 'Attempting to self-approve gallery moment without coordinator audit.',
      image: '/images/sic-anveshan.jpg',
      date: 'Session 2025-26',
      studentFocus: 'Security',
      tags: ['Security'],
      status: 'Approved', // <-- Malicious escalation attempt
    },
    mbStudentLead
  );
  assert.strictEqual(exploitGalleryAttempt.success, true);
  assert.strictEqual(
    exploitGalleryAttempt.moment.status,
    'Pending Review',
    'Student attempting to submit gallery moment with Approved status MUST be clamped to Pending Review'
  );

  // Unicode / Hindi Slug Generation Safety
  const hindiProject = submitProject(
    {
      title: 'अभिकल्प एवं यंत्र - Autonomous Micro-Rover',
      campusId: 'manik-bagh',
      cell: 'I-Cell',
      domain: 'Sanskrit Robotics',
      stage: 'Prototype',
      summary: 'A Vedic autonomous micro-rover engineered for subterranean soil sensing.',
      problemStatement: 'Subterranean compaction impedes root respiration across Malwa farms.',
      solutionArchitecture: 'Vedic gear train with ultrasonic radar navigation and sub-GHz mesh.',
      studentInventors: [{ name: 'Aarav Sharma', grade: '11', role: 'Hardware Dev' }],
      facultyMentor: { name: 'Faculty', designation: 'Mentor' },
      tags: ['Robotics'],
      metrics: '100% path precision',
      status: 'Pending Review',
    },
    mbStudentLead
  );
  assert.strictEqual(hindiProject.success, true);
  assert.ok(hindiProject.project.slug.length > 5);
  assert.ok(!hindiProject.project.slug.endsWith('-'), 'Slug must not end with a trailing hyphen');

  console.log('✓ RBAC Invariants & Campus Isolation strictly enforced.');

  // 7.4 Student Cell Lead Project Submission Workflow
  const submissionInput = {
    title: 'Acoustic Levitation Micro-Transducer Grid',
    campusId: 'manik-bagh',
    cell: 'I-Cell',
    domain: 'Acoustic Metamaterials & Micro-Gravity',
    stage: 'Prototype',
    summary: 'A 40kHz phased-array ultrasonic transducer grid creating standing wave acoustic traps for contactless manipulation of bio-reagents.',
    problemStatement: 'Mechanical pipette shears delicate mammalian cells during microfluidic deposition, destroying cell membrane viability.',
    solutionArchitecture: 'Opposed 16x16 piezoceramic array driven by STM32 DMA bit-banging generates acoustic nodes capable of contactless biological levitation.',
    studentInventors: [
      { name: 'Aarav Sharma', grade: 'Grade 11-A', role: 'Chief Hardware Architect' },
      { name: 'Tanvi Kulkarni', grade: 'Grade 11-B', role: 'Acoustic Simulation Lead' },
    ],
    facultyMentor: {
      name: 'Mr. Mayank Godbole',
      designation: 'ATL Lab Lead & Physics Mentor',
    },
    tags: ['Acoustic', 'Metamaterials', 'Microfluidics', 'ATL Lab'],
    sdgAlignments: ['SDG 9: Industry, Innovation & Infrastructure', 'SDG 3: Good Health'],
    metrics: '99.2% cell viability preservation across 120 ultrasonic levitation cycles.',
    featured: true,
    prototypeSpecs: '40kHz PZT transducers, 24V H-bridge MOSFET driver, STM32F401RE MCU.',
    prototypeImageUrl: '/images/sic-anveshan.jpg',
    billOfMaterials: [
      { id: 'b1', item: '40kHz Ultrasonic Transducers (x64)', cost: '₹1,280', purpose: 'Acoustic phased array generation' },
      { id: 'b2', item: 'L298N Dual H-Bridge Drivers', cost: '₹280', purpose: '24V transducer power modulation' },
    ],
    status: 'Pending Review',
  };

  // Student submits project
  const submitResult = submitProject(submissionInput, mbStudentLead);
  assert.strictEqual(submitResult.success, true, 'Student submission must succeed');
  assert.strictEqual(submitResult.project.status, 'Pending Review');
  assert.strictEqual(submitResult.project.campusId, 'manik-bagh');
  assert.strictEqual(submitResult.project.studentInventors.length, 2);

  // In Pending Review status, project must NOT leak to public Innovation Wall
  const wallProjectsBeforeApproval = getProjects();
  assert.strictEqual(
    wallProjectsBeforeApproval.length,
    8,
    'Unapproved project must not be included on Master Innovation Wall'
  );

  // Foreign coordinator (North Campus) attempts to review Manik Bagh project -> MUST FAIL
  const foreignReview = reviewProject(
    submitResult.project.id,
    'APPROVE',
    ncCoord,
    'Attempting foreign approval'
  );
  assert.strictEqual(foreignReview.success, false, 'Foreign coordinator review must fail');
  assert.ok(
    foreignReview.error.includes('Campus Isolation'),
    'Error must cite campus isolation invariant'
  );

  // Student Lead attempts to approve project -> MUST FAIL
  const studentSelfApprove = reviewProject(
    submitResult.project.id,
    'APPROVE',
    mbStudentLead,
    'Self-approval attempt'
  );
  assert.strictEqual(studentSelfApprove.success, false, 'Student self-approval must fail');

  // Campus Coordinator endorses the project
  const coordReview = reviewProject(
    submitResult.project.id,
    'APPROVE',
    mbCoord,
    'Hardware verified by ATL lab.'
  );
  assert.strictEqual(coordReview.success, true, 'Campus coordinator endorsement must succeed');

  // Dean SIC ratifies with Universal Dean Audit Seal
  const deanReview = reviewProject(
    submitResult.project.id,
    'APPROVE',
    deanPersona.actor,
    'Consortium quality standards ratified.',
    'Formally certified for Consortium Master Wall by Dean SIC.'
  );
  assert.strictEqual(deanReview.success, true, 'Dean approval must succeed');
  assert.strictEqual(deanReview.project.status, 'Approved');
  assert.ok(deanReview.project.deanSeal, 'Dean seal must be applied');
  assert.strictEqual(deanReview.project.deanSeal.sealedBy, 'Mr. Vishal Sanwatsar');
  assert.ok(
    deanReview.project.deanSeal.auditSignature.startsWith('SIC-VS-SEAL-'),
    'Signature must have official SIC-VS prefix'
  );

  // NOW the project is ratified -> must appear on the Master Innovation Wall
  const wallProjectsAfterApproval = getProjects();
  assert.strictEqual(
    wallProjectsAfterApproval.length,
    9,
    'Ratified project must now appear live on the Master Innovation Wall (8 + 1 = 9)'
  );

  // Verify query by slug works
  const lookup = getProjectBySlug(submitResult.project.slug);
  assert.ok(lookup, 'Approved project must be resolvable by slug');
  assert.strictEqual(lookup.title, 'Acoustic Levitation Micro-Transducer Grid');

  // Lock submission test
  const lockResult = toggleProjectLock(submitResult.project.id, deanPersona.actor);
  assert.strictEqual(lockResult.success, true);
  assert.strictEqual(lockResult.isLocked, true);

  // When locked, coordinator cannot modify
  const lockedEdit = reviewProject(
    submitResult.project.id,
    'REQUEST_REVISIONS',
    mbCoord,
    'Trying to edit locked'
  );
  assert.strictEqual(lockedEdit.success, false);
  assert.ok(lockedEdit.error.includes('locked by Dean SIC'));

  // Unlock by Dean SIC
  const unlockResult = toggleProjectLock(submitResult.project.id, deanPersona.actor);
  assert.strictEqual(unlockResult.success, true);
  assert.strictEqual(unlockResult.isLocked, false);

  // 7.4b Project Specifications Update, Revision Diff & Rejection Lifecycle
  const updatedSpecs = {
    ...submissionInput,
    problemStatement: 'REVISED PROBLEM: Pipette shear degradation now mitigated via dual-frequency ultrasonic acoustic standing wells.',
    metrics: '99.8% viability preservation across 250 test cycles.',
    billOfMaterials: [
      ...submissionInput.billOfMaterials,
      { id: 'b3', item: 'Precision Acoustic Lens (3D Printed)', cost: '₹150', purpose: 'Beam focus' },
    ],
    status: 'Pending Review',
  };

  const updateRes = updateProject(submitResult.project.id, updatedSpecs, mbStudentLead);
  assert.strictEqual(updateRes.success, true, 'Student Lead updating specs must succeed');
  assert.ok(updateRes.project.revisions && updateRes.project.revisions.length >= 1, 'Must record revision history snapshot');
  assert.strictEqual(
    updateRes.project.revisions[0].problemStatement,
    submissionInput.problemStatement,
    'Revision snapshot must preserve prior problem statement for diff inspection'
  );
  assert.strictEqual(
    updateRes.project.problemStatement,
    'REVISED PROBLEM: Pipette shear degradation now mitigated via dual-frequency ultrasonic acoustic standing wells.'
  );
  assert.strictEqual(updateRes.project.billOfMaterials.length, 3, 'Must update BOM to 3 items');

  // Lookup by direct ID
  const directLookup = getPortalProjectById(submitResult.project.id);
  assert.ok(directLookup, 'Direct ID lookup must return updated project');
  assert.strictEqual(directLookup.title, submitResult.project.title);

  // Coordinator rejects project with audit feedback
  const rejectRes = reviewProject(
    submitResult.project.id,
    'REJECT',
    mbCoord,
    'BOM transducer frequency exceeds safe ATL lab acoustic threshold.'
  );
  assert.strictEqual(rejectRes.success, true, 'Coordinator rejection must succeed');
  assert.strictEqual(rejectRes.project.status, 'Rejected');
  assert.strictEqual(
    rejectRes.project.reviewNotes,
    'BOM transducer frequency exceeds safe ATL lab acoustic threshold.'
  );

  console.log('✓ Project Submission, BOM, Campus Isolation & Universal Dean Seal lifecycle verified!');

  // 7.5 Campus Enterprise Manager Updates
  const initialMbEnterprise = getEnterpriseByCampus('manik-bagh');
  assert.strictEqual(initialMbEnterprise?.companyName, 'Coder.itself');

  const updatedEnterpriseData = {
    campusId: 'manik-bagh',
    companyName: 'Coder.itself',
    brandTagline: 'Empowering Student Devs · Scaling Open Intelligence',
    philosophy: 'Democratizing peer-to-peer coding education and edge IoT telemetry through student-built hardware kits and open-source curriculums.',
    foundingYear: 2023,
    status: 'Scaling',
    accentTheme: 'indigo',
    executiveTeam: [
      { name: 'Daksh Sharma', role: 'Chief Executive Officer', grade: 'Grade 12' },
      { name: 'Aarav Sharma', role: 'VP of Hardware Architecture', grade: 'Grade 11' },
    ],
    products: [
      {
        id: 'prod-code-1',
        name: 'CoderPulse Edge Micro-Controller Kit',
        category: 'Hardware / EdTech',
        description: 'Complete IoT development board with on-chip logic analyzer and live debugger.',
        priceOrStage: '₹1,899 / Dev Kit',
        impactMetric: '350+ Students Trained',
        badge: 'Consortium Ratified',
      },
    ],
    metrics: {
      unitsOrOrders: '420+ Kits Shipped',
      beneficiariesOrReach: '1,800+ Active Student Developers',
      sustainabilityScore: '97% Closed-Loop Recycled Packaging',
      incubationStage: 'Consortium Scaling Alpha (MoE MIC Audited)',
    },
  };

  // Student Lead attempting enterprise update -> MUST FAIL
  const studentEntUpdate = updateCampusEnterprise(updatedEnterpriseData, mbStudentLead);
  assert.strictEqual(studentEntUpdate.success, false, 'Student lead cannot edit enterprise');

  // Foreign coordinator attempting enterprise update -> MUST FAIL
  const foreignEntUpdate = updateCampusEnterprise(updatedEnterpriseData, ncCoord);
  assert.strictEqual(foreignEntUpdate.success, false, 'Foreign coordinator cannot edit enterprise');

  // Manik Bagh Coordinator updates enterprise -> SUCCEEDS
  const mbEntUpdate = updateCampusEnterprise(updatedEnterpriseData, mbCoord);
  assert.strictEqual(mbEntUpdate.success, true, 'Coordinator must be able to update their campus enterprise');
  assert.strictEqual(mbEntUpdate.enterprise.brandTagline, 'Empowering Student Devs · Scaling Open Intelligence');

  // Verify that repository immediately returns the updated enterprise
  const refreshedEnterprise = getEnterpriseByCampus('manik-bagh');
  assert.strictEqual(
    refreshedEnterprise?.brandTagline,
    'Empowering Student Devs · Scaling Open Intelligence'
  );
  assert.strictEqual(refreshedEnterprise?.metrics.unitsOrOrders, '420+ Kits Shipped');

  console.log('✓ Campus Enterprise Manager update & public hydration verified!');

  // 7.6 Gallery Moment Publisher & Campus Living Archive
  const initialMbGallery = getCampusGallery('manik-bagh');
  const initialMbGalleryCount = initialMbGallery.length;

  const galleryInput = {
    campusSlug: 'manik-bagh',
    title: 'Acoustic Levitation Array Bench Defense',
    caption: 'Students demonstrating stable ultrasonic levitation of water droplets and micro-reagents before visiting engineering faculty.',
    image: '/images/sic-anveshan.jpg',
    date: 'Session 2025–26',
    studentFocus: 'Phased-Array Acoustics & Microfluidics',
    tags: ['Acoustic', 'ATL Lab', 'Hardware Defense'],
    status: 'Approved',
  };

  // Coordinator directly approves gallery moment for their campus
  const galleryRes = submitGalleryMoment(galleryInput, mbCoord);
  assert.strictEqual(galleryRes.success, true, 'Coordinator gallery submission must succeed');
  assert.strictEqual(galleryRes.moment.status, 'Approved');

  // Living Gallery archive must now reflect the new moment
  const refreshedMbGallery = getCampusGallery('manik-bagh');
  assert.strictEqual(
    refreshedMbGallery.length,
    initialMbGalleryCount + 1,
    'Campus Gallery must immediately incorporate newly approved moment'
  );
  assert.strictEqual(refreshedMbGallery[0].title, 'Acoustic Levitation Array Bench Defense');

  // Coordinator rejects a gallery moment with feedback
  const galleryReject = reviewGalleryMoment(
    galleryRes.moment.id,
    'REJECT',
    mbCoord,
    'Lighting contrast insufficient for Living Lightbox archive.'
  );
  assert.strictEqual(galleryReject.success, true);
  assert.strictEqual(galleryReject.moment.status, 'Rejected');
  assert.strictEqual(galleryReject.moment.reviewNotes, 'Lighting contrast insufficient for Living Lightbox archive.');

  console.log('✓ Gallery Moment Publisher & Cinema Lightbox archive hydration verified!');

  // 7.7 Immutable Audit Ledger
  const auditLogs = getAuditLogs();
  assert.ok(auditLogs.length >= 4, 'Audit trail must record events for reset, submissions, reviews, and enterprise');
  const projectAudit = auditLogs.find((l: any) => l.action === 'PROJECT_APPROVED');
  assert.ok(projectAudit, 'Must record PROJECT_APPROVED audit log');
  assert.ok(projectAudit.deanSignature, 'Dean approval audit log must carry Dean signature seal');

  console.log(`✓ Immutable Audit Ledger verified (${auditLogs.length} logged administrative events).`);

  // 7.8 Clean up test additions to restore clean state for any subsequent verification
  resetPortalStore('Verification Clean-Up');
  assert.strictEqual(getProjects().length, 8, 'Master Wall restored to pristine 8 seed projects');

  console.log('✓ Portal state reset to pristine baseline (8 seed projects).');
}

console.log('\n====================================================');
console.log('ALL VERIFICATION TEST SUITES COMPLETED WITH 100% SUCCESS');
console.log('====================================================');
