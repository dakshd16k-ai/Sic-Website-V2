import React from 'react';
import { readStore } from '../../lib/db/portalStore';
import { MASTER_INNOVATION_WALL_PROJECTS } from '../../lib/db/seed';
import PortalWorkspace from '../../components/portal/PortalWorkspace';
import Footer from '../../components/Footer';

export const metadata = {
  title: 'Consortium Contributor Portal — School Innovation Council',
  description:
    'Decentralized governance portal for School Innovation Council. Role-based access for Dean SIC Mr. Vishal Sanwatsar, faculty coordinators, and student cell leads across the four Choithram institutions.',
};

export const dynamic = 'force-dynamic';

export default function ContributorPortalPage() {
  const store = readStore();
  const totalSeedCount = MASTER_INNOVATION_WALL_PROJECTS.length;

  return (
    <div className="relative min-h-screen bg-[#07080B] text-[#F1F3F7]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-20">
        <PortalWorkspace
          initialProjects={store.projects}
          initialGalleryMoments={store.galleryMoments}
          initialEnterprises={store.enterprises}
          initialAuditLogs={store.auditLogs}
          totalSeedCount={totalSeedCount}
        />
      </main>
      <Footer />
    </div>
  );
}
