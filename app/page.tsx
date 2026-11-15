import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight, Sparkles, Building2 } from 'lucide-react';
import { getCampuses, getProjects } from '../lib/db/repository';
import { getCampusUrl, CAMPUS_OFFICIAL_LOGOS } from '../lib/slugs';
import KineticHeroSIC from '../components/KineticHeroSIC';
import Card3DTilt from '../components/Card3DTilt';
import CinemaPhotoLightbox, { GalleryPhoto } from '../components/CinemaPhotoLightbox';
import SICVisionAnimation from '../components/SICVisionAnimation';
import Footer from '../components/Footer';

export default function HomePage() {
  const campuses = getCampuses();
  const allProjects = getProjects();

  // 4 Gallery Photos for Cinema Lightbox
  const galleryPhotos: GalleryPhoto[] = [
    {
      id: 'gallery-mb',
      campus: 'Choithram School, Manik Bagh',
      campusSlug: 'manik-bagh',
      image: '/images/sic-anveshan.jpg',
      title: 'Anveshan National Science & Innovation Showcase',
      caption:
        'Students presenting working hardware models and biotechnology experiments to visiting council mentors and university evaluators.',
      date: 'Session 2025–26',
      studentFocus: 'ATL Prototyping & Biomaterials',
      tags: ['Anveshan', 'ATL Lab', 'Hardware', 'CleanTech'],
    },
    {
      id: 'gallery-nc',
      campus: 'Choithram School, North Campus (Nipania)',
      campusSlug: 'north-campus',
      image: '/images/sic-cbse-science.jpg',
      title: 'Regional CBSE Science & STEM Innovation Arena',
      caption:
        'North Campus student engineers testing embedded circuit telemetry, solar trackers, and agricultural soil telemetry nodes.',
      date: 'Session 2025–26',
      studentFocus: 'IoT Sensing & Autonomous Robotics',
      tags: ['Robotics', 'CBSE Science', 'Agritech', 'LoRaWAN'],
    },
    {
      id: 'gallery-ci',
      campus: 'Choithram International',
      campusSlug: 'international',
      image: '/images/sic-idea-generation.jpg',
      title: 'IB CAS & Design Thinking Ideation Sprint',
      caption:
        'Collaborative design thinking immersion applying Stanford d.school empathy rubrics to solve accessibility and community challenges.',
      date: 'Session 2025–26',
      studentFocus: 'Universal Assistive Design & SDG Goals',
      tags: ['IB DP', 'Design Thinking', 'Empathy', 'SDG 11'],
    },
    {
      id: 'gallery-tk',
      campus: 'Tirathbai Kalachand School',
      campusSlug: 'tirathbai-kalachand',
      image: '/images/sic-good-earth-plantation.jpg',
      title: 'Good Earth Ecological Action & Upcycling Drive',
      caption:
        'Hands-on campus plantation, biodiversity audit, and textile reclamation workshops turning scrap into educational manipulatives.',
      date: 'Session 2025–26',
      studentFocus: 'Circular Upcycling & Environmental Stewardship',
      tags: ['Good Earth', 'Upcycling', 'Community', 'Crafts'],
    },
  ];

  return (
    <div className="relative">
      {/* ══════════════════════════════════════════════════
          1. FIXED FULLSCREEN HERO SCREEN
          Monumental SIC with Cursor Kinetic Glint + Educational Wing + Sanskrit Motto
          ══════════════════════════════════════════════════ */}
      <KineticHeroSIC />

      {/* ══════════════════════════════════════════════════
          2. THE FOUR SCHOOL CARDS
          With 3D Perspective Tilt & Moving Specular Sheen
          ══════════════════════════════════════════════════ */}
      <section id="campuses" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Choithram Educational Society
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            The Four Schools
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
            Four autonomous institutions operating under a unified School Innovation Council framework.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {campuses.map((campus) => {
            const logoUrl =
              CAMPUS_OFFICIAL_LOGOS[campus.canonicalSlug] ||
              '/assets/choithram-logo.png';

            return (
              <Card3DTilt key={campus.id} maxTilt={6} className="h-full">
                <Link
                  href={getCampusUrl(campus.canonicalSlug)}
                  className="group rounded-2xl bg-obsidian-card/90 hover:bg-obsidian-raised border border-white/[0.08] hover:border-vedic-gold/50 p-6 flex flex-col justify-between h-full transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="space-y-6">
                    {/* Official School Logo */}
                    <div className="w-20 h-20 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center p-2.5 overflow-hidden group-hover:border-vedic-gold/40 group-hover:bg-white/[0.08] transition-all">
                      <Image
                        src={logoUrl}
                        alt={`${campus.name} Logo`}
                        width={72}
                        height={72}
                        className="w-full h-full object-contain filter drop-shadow"
                      />
                    </div>

                    {/* School Name Only */}
                    <div>
                      <h3 className="text-xl font-serif font-bold text-white group-hover:text-vedic-light transition-colors leading-snug">
                        {campus.name}
                      </h3>
                    </div>
                  </div>

                  {/* Clean Action Link */}
                  <div className="pt-5 mt-6 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono text-titanium-muted group-hover:text-vedic-gold transition-colors">
                    <span>Inspect Campus SIC</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </Card3DTilt>
            );
          })}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          3. COMMON GALLERY WITH CINEMATIC LIGHTBOX
          Clicking any photo opens full-bleed cinema modal with metadata
          ══════════════════════════════════════════════════ */}
      <section id="gallery" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Common Gallery
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Campus Highlights & Moments
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
            Photographs documenting student engagement, workshops, and exhibitions across our four campuses.
            Click any moment to enter Cinema Mode.
          </p>
        </div>

        {/* Interactive Cinema Lightbox Component */}
        <CinemaPhotoLightbox photos={galleryPhotos} />
      </section>

      {/* ══════════════════════════════════════════════════
          4. THE INNOVATION WALL
          Showcase of Student Inventions with Specs Triggers
          ══════════════════════════════════════════════════ */}
      <section id="wall" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/[0.06] pb-8">
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
              The Showcase
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
              Innovation Wall
            </h2>
            <p className="text-xs sm:text-sm text-titanium-secondary font-sans max-w-xl">
              Central catalog of student research, hardware models, and prototypes built across the four campuses.
            </p>
          </div>

          <Link
            href="/wall"
            className="btn-tactile inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-obsidian-card hover:bg-obsidian-raised border border-white/[0.1] text-xs font-mono font-medium text-titanium-primary hover:text-white transition-colors shrink-0"
          >
            <span>Open Master Wall</span>
            <ArrowRight className="w-3.5 h-3.5 text-vedic-gold" />
          </Link>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allProjects.slice(0, 6).map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-obsidian-card/80 border border-white/[0.08] hover:border-vedic-gold/40 p-6 space-y-4 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-vedic-gold px-2.5 py-0.5 rounded bg-vedic-gold/10 border border-vedic-gold/20">
                    {project.campusName.replace('Choithram School, ', '')}
                  </span>
                  <span className="text-[10px] font-mono text-titanium-muted">
                    {project.cell}
                  </span>
                </div>

                <h3 className="text-base font-serif font-bold text-white leading-snug">
                  {project.title}
                </h3>

                <p className="text-xs text-titanium-secondary font-sans leading-relaxed line-clamp-3">
                  {project.summary}
                </p>
              </div>

              {/* Student Inventors & Specs Trigger */}
              <div className="pt-3 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-titanium-muted">
                <span className="truncate max-w-[180px]">
                  By {project.studentInventors.map((s) => s.name).join(', ')}
                </span>
                <Link
                  href={`/wall?inspect=${project.slug}`}
                  className="text-vedic-gold hover:underline flex items-center gap-1 font-semibold"
                >
                  <span>Specs</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          5. VISION ANIMATION OF THE SIC
          Ideation -> Innovation -> Entrepreneurship
          ══════════════════════════════════════════════════ */}
      <section id="vision" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="text-[10px] font-mono uppercase tracking-widest text-vedic-gold font-semibold">
            Institutional Philosophy
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            The SIC Vision
          </h2>
          <p className="text-xs sm:text-sm text-titanium-secondary font-sans leading-relaxed">
            The three-stage progression guiding young minds from curiosity to real-world societal impact.
          </p>
        </div>

        {/* Vision Animation Component */}
        <SICVisionAnimation />
      </section>

      {/* ══════════════════════════════════════════════════
          6. FOOTER OF THE WEBSITE
          Clean, dignified institutional footer
          ══════════════════════════════════════════════════ */}
      <Footer />
    </div>
  );
}
