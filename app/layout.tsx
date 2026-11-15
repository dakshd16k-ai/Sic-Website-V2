import type { Metadata } from 'next';
import './globals.css';
import ConstellationCanvas from '../components/ConstellationCanvas';

export const metadata: Metadata = {
  title: 'SIC — School Innovation Council | Choithram Educational Society',
  description:
    'Official platform of the School Innovation Council (SIC) for Choithram Educational Society, Indore. Uniting Choithram Manik Bagh, North Campus, Choithram International, and Tirathbai Kalachand under Dean SIC Mr. Vishal Sanwatsar.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#07080B] text-[#F1F3F7] min-h-screen flex flex-col font-sans selection:bg-amber-500/25 selection:text-white antialiased">
        {/* Subtle Ambient Particle Canvas */}
        <ConstellationCanvas />

        {/* Clean Application Content (Starts directly at top of viewport) */}
        <main className="flex-1 relative z-10 pt-0">
          {children}
        </main>
      </body>
    </html>
  );
}
