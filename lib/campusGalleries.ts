import { CanonicalCampusSlug, resolveCampusSlug } from './slugs';
import { GalleryPhoto } from '../components/CinemaPhotoLightbox';
import { getApprovedGalleryMoments } from './db/portalStore';

export const CAMPUS_GALLERIES: Record<CanonicalCampusSlug, GalleryPhoto[]> = {
  'manik-bagh': [
    {
      id: 'gallery-mb-1',
      campus: 'Choithram School, Manik Bagh',
      campusSlug: 'manik-bagh',
      image: '/images/sic-anveshan.jpg',
      title: 'Anveshan National Science & Innovation Showcase',
      caption:
        'Students presenting working hardware models, acoustic metamaterials, and biotechnology experiments to visiting council mentors and university evaluators.',
      date: 'Session 2025–26',
      studentFocus: 'ATL Prototyping & Biomaterials',
      tags: ['Anveshan', 'ATL Lab', 'Hardware', 'CleanTech'],
    },
    {
      id: 'gallery-mb-2',
      campus: 'Choithram School, Manik Bagh',
      campusSlug: 'manik-bagh',
      image: '/images/sic-shakti-pumps-visit.jpg',
      title: 'Shakti Pumps Industrial Immersion & Fluid Telemetry',
      caption:
        'Senior innovators analyzing automated manufacturing lines, high-pressure pump dynamometers, and precision industrial fluid control systems.',
      date: 'Session 2025–26',
      studentFocus: 'Industrial Automation & Motor Mechanics',
      tags: ['Industry Visit', 'Fluid Telemetry', 'Motors', 'E-Cell'],
    },
    {
      id: 'gallery-mb-3',
      campus: 'Choithram School, Manik Bagh',
      campusSlug: 'manik-bagh',
      image: '/images/sic-ipr-workshop.jpg',
      title: 'Intellectual Property Rights & Patent Filing Clinic',
      caption:
        'Comprehensive legal clinic mentoring student inventors through prior-art searches, patent claim drafting, and provisional filings under Dean guidance.',
      date: 'Session 2025–26',
      studentFocus: 'Prior Art Search & Patent Prosecution',
      tags: ['IPR', 'Patents', 'Legal Clinic', 'I-Cell'],
    },
    {
      id: 'gallery-mb-4',
      campus: 'Choithram School, Manik Bagh',
      campusSlug: 'manik-bagh',
      image: '/images/sic-plantation-drive.jpg',
      title: 'Good Earth Afforestation & Soil Sensor Array Deployment',
      caption:
        'Deploying smart IoT capacitive soil moisture arrays and biodegradable seed pods across native botanical beds during the campus sustainability drive.',
      date: 'Session 2025–26',
      studentFocus: 'Ecological Sensor Networks & Bio-Restoration',
      tags: ['Good Earth', 'Afforestation', 'Soil Sensing', 'BioPods'],
    },
  ],

  'north-campus': [
    {
      id: 'gallery-nc-1',
      campus: 'Choithram School, North Campus (Nipania)',
      campusSlug: 'north-campus',
      image: '/images/sic-cbse-science.jpg',
      title: 'Regional CBSE Science & STEM Innovation Arena',
      caption:
        'North Campus student engineers calibrating multi-sensor telemetry boards, dual-axis solar trackers, and agricultural sensor clusters.',
      date: 'Session 2025–26',
      studentFocus: 'IoT Embedded Systems & Solar Tracking',
      tags: ['CBSE Science', 'STEM Arena', 'Sensors', 'Robotics'],
    },
    {
      id: 'gallery-nc-2',
      campus: 'Choithram School, North Campus (Nipania)',
      campusSlug: 'north-campus',
      image: '/images/sic-industrial-visit.jpg',
      title: 'Pithampur Industrial Corridor Automation Visit',
      caption:
        'Factory-floor exposure analyzing automated robotic arms, programmable logic controllers (PLCs), and edge sensor integration in manufacturing.',
      date: 'Session 2025–26',
      studentFocus: 'Factory Automation & PLC Programming',
      tags: ['Industrial Corridor', 'Automation', 'Robotics', 'Industry 4.0'],
    },
    {
      id: 'gallery-nc-3',
      campus: 'Choithram School, North Campus (Nipania)',
      campusSlug: 'north-campus',
      image: '/images/sic-anveshan.jpg',
      title: 'LoRaWAN Agritech Node Prototyping Showcase',
      caption:
        'Demonstrating long-range wireless soil telemetry transmitters designed for low-power operation across rural Malwa farms.',
      date: 'Session 2025–26',
      studentFocus: 'Wireless Telemetry & Sub-GHz Networks',
      tags: ['LoRaWAN', 'Agritech', 'Soil Telemetry', 'I-Cell'],
    },
    {
      id: 'gallery-nc-4',
      campus: 'Choithram School, North Campus (Nipania)',
      campusSlug: 'north-campus',
      image: '/images/sic-ipr-workshop.jpg',
      title: 'Circuit Schematic Defense & Patent Clinic',
      caption:
        'Workshops on formal schematic documentation, Gerber file generation, and defending hardware claims before patent examiners.',
      date: 'Session 2025–26',
      studentFocus: 'Hardware Schematics & Defensive Documentation',
      tags: ['IPR', 'PCB Design', 'Schematics', 'Patents'],
    },
  ],

  'international': [
    {
      id: 'gallery-ci-1',
      campus: 'Choithram International',
      campusSlug: 'international',
      image: '/images/sic-idea-generation.jpg',
      title: 'IB CAS & Stanford d.school Design Sprint',
      caption:
        'Collaborative design thinking immersion applying empathy rubrics to solve accessibility challenges for visually impaired learners.',
      date: 'Session 2025–26',
      studentFocus: 'Universal Assistive Design & SDG Goals',
      tags: ['IB DP', 'Design Thinking', 'Empathy', 'SDG 11'],
    },
    {
      id: 'gallery-ci-2',
      campus: 'Choithram International',
      campusSlug: 'international',
      image: '/images/sic-ipr-workshop.jpg',
      title: 'Global IP Protocols & Open-Source Hardware Summit',
      caption:
        'Analyzing international patent treaties (PCT), open-source hardware licenses (CERN OHL), and ethical technology commercialization.',
      date: 'Session 2025–26',
      studentFocus: 'Global IP Frameworks & Open Standards',
      tags: ['International IP', 'Open Source', 'PCT', 'Ethics'],
    },
    {
      id: 'gallery-ci-3',
      campus: 'Choithram International',
      campusSlug: 'international',
      image: '/images/sic-anveshan.jpg',
      title: 'Tactile Matrix & Assistive Hardware Exhibition',
      caption:
        'Showcasing micro-solenoid refreshable Braille displays and low-cost assistive apparatuses to international Baccalaureate moderators.',
      date: 'Session 2025–26',
      studentFocus: 'Micro-Actuators & Tactile Interfaces',
      tags: ['Assistive Tech', 'Braille', 'IB CAS', 'Haptics'],
    },
    {
      id: 'gallery-ci-4',
      campus: 'Choithram International',
      campusSlug: 'international',
      image: '/images/sic-industrial-visit.jpg',
      title: 'Advanced Robotics & Smart Logistics Immersion',
      caption:
        'Students analyzing cyber-physical logistics nodes, automated guided vehicles (AGVs), and machine vision quality inspection systems.',
      date: 'Session 2025–26',
      studentFocus: 'Cyber-Physical Systems & Machine Vision',
      tags: ['Machine Vision', 'AGVs', 'Smart Logistics', 'E-Cell'],
    },
  ],

  'tirathbai-kalachand': [
    {
      id: 'gallery-tk-1',
      campus: 'Tirathbai Kalachand School',
      campusSlug: 'tirathbai-kalachand',
      image: '/images/sic-good-earth-plantation.jpg',
      title: 'Good Earth Ecological Action & Upcycled Materials Drive',
      caption:
        'Hands-on campus plantation, biodiversity audit, and textile reclamation workshops turning scrap into educational manipulatives.',
      date: 'Session 2025–26',
      studentFocus: 'Circular Upcycling & Environmental Stewardship',
      tags: ['Good Earth', 'Upcycling', 'Community', 'Crafts'],
    },
    {
      id: 'gallery-tk-2',
      campus: 'Tirathbai Kalachand School',
      campusSlug: 'tirathbai-kalachand',
      image: '/images/sic-plantation-drive.jpg',
      title: 'Community Organic Kitchen Garden & Micro-Irrigation',
      caption:
        'Constructing low-cost gravity-fed drip irrigation rigs from reclaimed PVC conduit and salvaged moisture float valves.',
      date: 'Session 2025–26',
      studentFocus: 'Frugal Micro-Irrigation & Permaculture',
      tags: ['Organic Garden', 'Gravity Drip', 'Frugal Tech', 'Water'],
    },
    {
      id: 'gallery-tk-3',
      campus: 'Tirathbai Kalachand School',
      campusSlug: 'tirathbai-kalachand',
      image: '/images/sic-anveshan.jpg',
      title: 'Frugal Science Showcase & Upcycled Lab Models',
      caption:
        'Young makers demonstrating physics, optics, and mechanics apparatuses fabricated entirely from repurposed scrap materials.',
      date: 'Session 2025–26',
      studentFocus: 'Hands-on Mechanics & Frugal Apparatuses',
      tags: ['Frugal Science', 'Makers', 'Physics Models', 'Recycled'],
    },
    {
      id: 'gallery-tk-4',
      campus: 'Tirathbai Kalachand School',
      campusSlug: 'tirathbai-kalachand',
      image: '/images/sic-idea-generation.jpg',
      title: 'Grassroots Maker Sprint & Community Problem Discovery',
      caption:
        'Workshops identifying neighborhood municipal waste challenges and turning textile cuttings into tactile math manipulatives.',
      date: 'Session 2025–26',
      studentFocus: 'Community Discovery & Tactile Education',
      tags: ['Maker Sprint', 'Grassroots', 'Textiles', 'Tactile Tools'],
    },
  ],
};

export function getCampusGallery(slugOrAlias: string): GalleryPhoto[] {
  const canonical = resolveCampusSlug(slugOrAlias) || (slugOrAlias as CanonicalCampusSlug) || 'manik-bagh';
  const basePhotos = CAMPUS_GALLERIES[canonical] || CAMPUS_GALLERIES['manik-bagh'];
  try {
    const portalMoments = getApprovedGalleryMoments(canonical);
    if (!portalMoments || portalMoments.length === 0) {
      return basePhotos;
    }
    const converted: GalleryPhoto[] = portalMoments.map((m) => ({
      id: m.id,
      campus: m.campus,
      campusSlug: m.campusSlug,
      image: m.image,
      title: m.title,
      caption: m.caption,
      date: m.date,
      studentFocus: m.studentFocus,
      tags: m.tags,
    }));
    return [...converted, ...basePhotos];
  } catch {
    return basePhotos;
  }
}
