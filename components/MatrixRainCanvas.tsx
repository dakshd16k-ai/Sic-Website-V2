'use client';

import React, { useEffect, useRef } from 'react';

export interface MatrixRainCanvasProps {
  cellType: 'I-Cell' | 'E-Cell' | 'Good Earth' | string;
  className?: string;
  /** Opacity of stream trail (spec requires 10%–16%, default 0.14) */
  opacity?: number;
}

interface ColumnStream {
  laneIndex: number;
  x: number;
  y: number;
  speed: number;
  tailLength: number;
  tokens: string[];
  mutateTimer: number;
}

const CONTEXTUAL_GLYPHS: Record<
  string,
  {
    primary: string; // Tail stream
    accent: string;  // Mid stream
    glow: string;    // Lead droplet head
    tokens: string[];
  }
> = {
  'I-Cell': {
    primary: '#38BDF8', // Cyan
    accent: '#6366F1',  // Electric Indigo
    glow: '#E0F2FE',    // Radiant Ice Cyan Head
    tokens: [
      'GPIO_24', 'I2C_SDA', 'CLK_16MHz', '01101001', 'PWM_94%', 'ESP32_S3',
      'V_CC=3.3V', 'Ω', 'µF', 'अभिकल्प', 'प्रोटोटाइप', 'यंत्र', 'शोध',
      '0x7F', 'MOSI', 'MISO', 'SCK', 'UART_TX', 'ADC_12B', 'RTC_32k',
      'Vdd', 'RESET#', 'SPI_CS', 'INTR_1', 'शिल्प', '101101', 'HEX_E4',
      'FPGA', 'RISC-V', 'PCB_v2', 'NAND_0', 'LOGIC_1'
    ],
  },
  'E-Cell': {
    primary: '#F59E0B', // Vedic Gold
    accent: '#D97706',  // Amber Phosphor
    glow: '#FEF3C7',    // Luminous Pale Amber Head
    tokens: [
      'CAC:LTV', 'TAM_₹140Cr', '▲ +18.4%', 'SEED_GRANT', 'EBITDA_POS',
      'RUNWAY_18M', 'UNIT_ECO_₹42', 'उद्यम', 'पूंजी', 'विस्तार', 'बाज़ार',
      'प्रबंधन', 'ARR_₹2.4Cr', 'MRR_8.2%', 'ROI_3.8x', 'SERIES_A',
      'P&L', 'CAP_TABLE', 'EQUITY_12%', 'BURN_LOW', '₹50L_ANGEL',
      'VALUATION', 'COHORT_04', 'SCALE_10X', 'PITCH_DECK', 'CAGR_24%'
    ],
  },
  'Good Earth': {
    primary: '#10B981', // Forest Emerald
    accent: '#34D399',  // Bio-Luminescent Mint
    glow: '#D1FAE5',    // Radiant Mint Head
    tokens: [
      'C₆H₁₂O₆', 'CO₂_OFFSET: -14kg', '98.4%_CIRCULAR', 'ΔpH_6.8',
      'N:P:K [4:2:1]', 'BIO_POD', 'H₂O_SAVED: 840L', 'प्रकृति', 'संवर्धन',
      'वसुधैव', 'धरा', 'हरित', 'SOLAR_8.4kW', 'BIOMASS_72%', 'RECYCLE',
      'COMPOST_92%', 'SOIL_ORGANIC', 'µg/m³: 18', 'AQUIFER', 'CHLOROPHYLL',
      'ECO_AUDIT', 'PLASTIC_FREE', 'ZERO_WASTE'
    ],
  },
};

export default function MatrixRainCanvas({
  cellType,
  className = '',
  opacity = 0.14,
}: MatrixRainCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let lastTimestamp = 0;
    // Authentic cinematic Matrix terminal cadence (~28 FPS)
    const targetInterval = 1000 / 28;

    const palette = CONTEXTUAL_GLYPHS[cellType] || CONTEXTUAL_GLYPHS['I-Cell'];
    const tokenSet = palette.tokens;

    let width = 0;
    let height = 0;
    let columns: ColumnStream[] = [];
    const rowHeight = 17;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initColumns = (currentWidth: number, currentHeight: number) => {
      // Calculate dedicated non-overlapping column lanes (~92-110px wide)
      const colCount = Math.max(2, Math.floor(currentWidth / 96));
      const laneWidth = currentWidth / colCount;
      columns = [];

      for (let i = 0; i < colCount; i++) {
        const tailLength = Math.floor(Math.random() * 7) + 8; // 8-14 tokens
        const streamTokens: string[] = [];
        for (let t = 0; t < tailLength; t++) {
          streamTokens.push(tokenSet[Math.floor(Math.random() * tokenSet.length)]);
        }

        columns.push({
          laneIndex: i,
          x: Math.floor(i * laneWidth + 8),
          y: (Math.random() - 1) * currentHeight * 1.2, // Staggered entry above card
          speed: prefersReducedMotion ? 0.2 : Math.random() * 0.95 + 0.85, // 0.85 - 1.80 px/frame
          tailLength,
          tokens: streamTokens,
          mutateTimer: Math.floor(Math.random() * 20),
        });
      }
    };

    const handleResize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      const newWidth = Math.floor(rect.width);
      const newHeight = Math.floor(rect.height);

      if (newWidth <= 0 || newHeight <= 0) return;

      // Ignore micro-resizes (<6px) triggered by 3D card tilt to prevent drops restarting
      if (Math.abs(newWidth - width) < 6 && Math.abs(newHeight - height) < 6 && columns.length > 0) {
        return;
      }

      width = newWidth;
      height = newHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initColumns(width, height);
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    const render = (timestamp: number) => {
      animationFrameId = requestAnimationFrame(render);

      // Guard against huge first-frame delta
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
        return;
      }

      const elapsed = timestamp - lastTimestamp;
      if (elapsed < targetInterval) return;
      lastTimestamp = timestamp - (elapsed % targetInterval);

      if (width <= 0 || height <= 0 || columns.length === 0) return;

      // Clear card background canvas
      ctx.clearRect(0, 0, width, height);

      ctx.font = '9.5px "JetBrains Mono", "Nirmala UI", Consolas, "Fira Code", monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';

      const colCount = columns.length;
      const laneWidth = width / colCount;

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];

        // Advance vertical drop position
        col.y += col.speed * (elapsed / 32);

        // Periodic glyph mutation for authentic Matrix character flicker (disabled if reduced motion)
        if (!prefersReducedMotion) {
          col.mutateTimer++;
          if (col.mutateTimer > 9) {
            col.mutateTimer = 0;
            const mutateIndex = Math.floor(Math.random() * col.tailLength);
            col.tokens[mutateIndex] = tokenSet[Math.floor(Math.random() * tokenSet.length)];
          }
        }

        // Reset column if entire tail has passed below the card
        if (col.y - col.tailLength * rowHeight > height) {
          col.y = -Math.random() * 80 - 20;
          col.speed = prefersReducedMotion ? 0.2 : Math.random() * 0.95 + 0.85;
          col.tailLength = Math.floor(Math.random() * 7) + 8;
          for (let t = 0; t < col.tailLength; t++) {
            col.tokens[t] = tokenSet[Math.floor(Math.random() * tokenSet.length)];
          }
        }

        // Clip column lane so wide tokens never spill over adjacent streams
        ctx.save();
        ctx.beginPath();
        ctx.rect(col.laneIndex * laneWidth + 2, 0, laneWidth - 4, height);
        ctx.clip();

        // Draw trail tokens from head (k=0) to tail (k=tailLength-1)
        for (let k = 0; k < col.tailLength; k++) {
          const itemY = col.y - k * rowHeight;
          if (itemY < -20 || itemY > height + 10) continue;

          const token = col.tokens[k] || tokenSet[0];

          if (k === 0) {
            // Head glyph: Luminous high-visibility beacon with soft phosphor bloom
            ctx.save();
            ctx.shadowColor = palette.primary;
            ctx.shadowBlur = 6;
            ctx.fillStyle = palette.glow;
            ctx.globalAlpha = Math.min(0.85, opacity * 3.0);
            ctx.fillText(token, col.x, itemY);
            ctx.restore();
          } else {
            // Tail: Decaying phosphorescent stream
            const falloff = Math.pow(1 - k / col.tailLength, 1.35);
            ctx.fillStyle = k % 2 === 0 ? palette.primary : palette.accent;
            ctx.globalAlpha = falloff * opacity;
            ctx.fillText(token, col.x, itemY);
          }
        }

        ctx.restore();
      }

      ctx.globalAlpha = 1;
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [cellType, opacity]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 pointer-events-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}
