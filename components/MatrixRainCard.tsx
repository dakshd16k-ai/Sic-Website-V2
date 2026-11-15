'use client';

import React from 'react';
import Card3DTilt from './Card3DTilt';
import MatrixRainCanvas from './MatrixRainCanvas';

export interface MatrixRainCardProps {
  cellType: 'I-Cell' | 'E-Cell' | 'Good Earth' | string;
  children: React.ReactNode;
  className?: string;
  cardClassName?: string;
  maxTilt?: number;
  rainOpacity?: number;
}

export default function MatrixRainCard({
  cellType,
  children,
  className = '',
  cardClassName = '',
  maxTilt = 6,
  rainOpacity = 0.14,
}: MatrixRainCardProps) {
  const borderHover =
    cellType === 'I-Cell'
      ? 'hover:border-sky-400/40'
      : cellType === 'E-Cell'
      ? 'hover:border-amber-400/40'
      : 'hover:border-emerald-400/40';

  return (
    <Card3DTilt maxTilt={maxTilt} className={`h-full ${className}`}>
      <div
        className={`relative p-7 rounded-2xl bg-obsidian-card/90 hover:bg-obsidian-raised border border-white/[0.08] ${borderHover} shadow-xl flex flex-col justify-between h-full space-y-6 transition-all duration-300 overflow-hidden group ${cardClassName}`}
      >
        {/* Contextual Matrix Digital Rain Layer (Behind Text, pointer-events-none) */}
        <MatrixRainCanvas cellType={cellType} opacity={rainOpacity} />

        {/* Semi-opaque obsidian wash layer guaranteeing crisp 100% typography readability */}
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-obsidian-card/40 via-transparent to-obsidian-card/50" />

        {/* Crisp front-facing interactive card content */}
        <div className="relative z-10 flex flex-col justify-between h-full space-y-6">
          {children}
        </div>
      </div>
    </Card3DTilt>
  );
}
