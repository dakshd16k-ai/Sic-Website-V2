'use client';

import React, { useEffect, useRef } from 'react';

interface Particle3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  baseRadius: number;
  baseAlpha: number;
  color: string;
  // Projected screen coordinates updated each frame
  projX: number;
  projY: number;
  projRadius: number;
  scale: number;
  alpha: number;
}

export default function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let cssWidth = window.innerWidth;
    let cssHeight = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      if (!canvas) return;
      cssWidth = window.innerWidth;
      cssHeight = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(cssWidth * dpr);
      canvas.height = Math.floor(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Check user preference for reduced motion
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Projection Constants
    const focalLength = 600;
    const cameraDistance = 800; // Z position of camera observer
    const zBound = 580; // Z range: [-580, +580]

    // Particle pool tuned for 3D volumetric field
    const particleCount = Math.min(Math.max(Math.floor((cssWidth * cssHeight) / 14000), 55), 88);
    const particles: Particle3D[] = [];

    const goldColors = ['#F59E0B', '#D97706', '#FBBF24', '#CBD5E1', '#E2E8F0'];

    // Helper: calculate frustum-aware world bounds at depth z
    const getWorldBoundAtZ = (z: number) => {
      const scale = focalLength / (cameraDistance - z);
      return {
        boundX: (cssWidth / 2 + 70) / scale,
        boundY: (cssHeight / 2 + 70) / scale,
      };
    };

    // Helper: assign layer-specific color and speed
    const getLayerAttributes = (z: number) => {
      if (z < -200) {
        // Deep space: atmospheric haze slate & gold
        return {
          baseRadius: Math.random() * 0.4 + 1.0, // ~1.0 - 1.4px
          baseAlpha: Math.random() * 0.10 + 0.16, // 0.16 - 0.26
          speedFactor: 0.45,
          color: Math.random() > 0.4 ? '#94A3B8' : '#D97706',
        };
      } else if (z > 200) {
        // Foreground star dust: luminous warm amber
        return {
          baseRadius: Math.random() * 0.6 + 2.2, // ~2.2 - 2.8px
          baseAlpha: Math.random() * 0.20 + 0.75, // 0.75 - 0.95
          speedFactor: 1.15,
          color: Math.random() > 0.5 ? '#FBBF24' : '#FDE68A',
        };
      } else {
        // Midground: crisp Vedic gold / amber
        return {
          baseRadius: Math.random() * 0.5 + 1.8, // ~1.8 - 2.3px
          baseAlpha: Math.random() * 0.20 + 0.50, // 0.50 - 0.70
          speedFactor: 0.85,
          color: goldColors[Math.floor(Math.random() * goldColors.length)],
        };
      }
    };

    for (let i = 0; i < particleCount; i++) {
      // Stratified z distribution so all depth zones are populated evenly
      const zSegment = (i / particleCount) * (zBound * 2) - zBound;
      const z = Math.max(-zBound + 10, Math.min(zBound - 10, zSegment + (Math.random() - 0.5) * 50));
      const { boundX, boundY } = getWorldBoundAtZ(z);
      const attrs = getLayerAttributes(z);

      particles.push({
        x: (Math.random() - 0.5) * 2 * boundX,
        y: (Math.random() - 0.5) * 2 * boundY,
        z,
        vx: (Math.random() - 0.5) * 0.38 * attrs.speedFactor,
        vy: (Math.random() - 0.5) * 0.38 * attrs.speedFactor,
        vz: (Math.random() - 0.5) * 0.22 * attrs.speedFactor,
        baseRadius: attrs.baseRadius,
        baseAlpha: attrs.baseAlpha,
        color: attrs.color,
        projX: 0,
        projY: 0,
        projRadius: 0,
        scale: 1,
        alpha: attrs.baseAlpha,
      });
    }

    // Interactive mouse tracking
    const mouse = {
      x: -2000,
      y: -2000,
      active: false,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.x = -2000;
      mouse.y = -2000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouse.active = false;
      mouse.x = -2000;
      mouse.y = -2000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchend', handleTouchEnd);

    // Scroll-responsive Z-warp translation
    let lastScrollY = window.scrollY;
    let warpVelocity = 0;

    const handleScroll = () => {
      if (prefersReducedMotion) return;
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      // Scrolling down propels particles forward towards the viewer (+z)
      warpVelocity += delta * 0.32;
      // Clamp instantaneous warp to prevent disorienting jumps
      if (warpVelocity > 16) warpVelocity = 16;
      if (warpVelocity < -16) warpVelocity = -16;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    // Interactive Camera Parallax State
    const cam = {
      x: 0,
      y: 0,
      targetX: 0,
      targetY: 0,
    };

    const render = () => {
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      // 1. Update Camera Parallax
      if (mouse.active && !prefersReducedMotion) {
        const normX = (mouse.x - cssWidth / 2) / (cssWidth / 2);
        const normY = (mouse.y - cssHeight / 2) / (cssHeight / 2);
        cam.targetX = normX * 110;
        cam.targetY = normY * 70;
      } else {
        cam.targetX = 0;
        cam.targetY = 0;
      }
      cam.x += (cam.targetX - cam.x) * 0.055;
      cam.y += (cam.targetY - cam.y) * 0.055;

      // 2. Dampen Scroll Z-Warp
      warpVelocity *= 0.91;
      if (Math.abs(warpVelocity) < 0.01) warpVelocity = 0;

      const halfW = cssWidth / 2;
      const halfH = cssHeight / 2;

      // 3. Update 3D Positions & Project to 2D Screen
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Drift + scroll warp (+warpVelocity propels particles forward towards viewer on scroll down)
        p.x += p.vx;
        p.y += p.vy;
        p.z += p.vz + warpVelocity;

        // Wrap Z coordinates seamlessly between -zBound and +zBound
        if (p.z < -zBound) {
          p.z += zBound * 2;
          const { boundX, boundY } = getWorldBoundAtZ(p.z);
          p.x = (Math.random() - 0.5) * 2 * boundX;
          p.y = (Math.random() - 0.5) * 2 * boundY;
          const attrs = getLayerAttributes(p.z);
          p.baseRadius = attrs.baseRadius;
          p.baseAlpha = attrs.baseAlpha;
          p.color = attrs.color;
        } else if (p.z > zBound) {
          p.z -= zBound * 2;
          const { boundX, boundY } = getWorldBoundAtZ(p.z);
          p.x = (Math.random() - 0.5) * 2 * boundX;
          p.y = (Math.random() - 0.5) * 2 * boundY;
          const attrs = getLayerAttributes(p.z);
          p.baseRadius = attrs.baseRadius;
          p.baseAlpha = attrs.baseAlpha;
          p.color = attrs.color;
        }

        // Frustum-aware X and Y wrapping
        const { boundX, boundY } = getWorldBoundAtZ(p.z);
        if (p.x < -boundX) p.x += boundX * 2;
        else if (p.x > boundX) p.x -= boundX * 2;

        if (p.y < -boundY) p.y += boundY * 2;
        else if (p.y > boundY) p.y -= boundY * 2;

        // Camera Perspective Projection
        const distFromCamera = cameraDistance - p.z;
        const scale = focalLength / distFromCamera;
        p.scale = scale;

        // Foreground objects shift significantly more than background (true parallax >3x)
        p.projX = (p.x - cam.x) * scale + halfW;
        p.projY = (p.y - cam.y) * scale + halfH;
        p.projRadius = Math.max(0.4, p.baseRadius * scale);

        // Continuous Depth of Field alpha & edge dissolve:
        // Softly fade near (z > 440) and far (z < -440) edges to eliminate visual pops when wrapping
        let edgeFade = 1.0;
        if (p.z > 440) {
          edgeFade = Math.max(0, (zBound - p.z) / (zBound - 440));
        } else if (p.z < -440) {
          edgeFade = Math.max(0, (p.z - (-zBound)) / (zBound - 440));
        }

        // Layer-dependent atmospheric haze / brightness
        let depthAlpha = p.baseAlpha;
        if (p.z < -200) {
          // Deep space soft atmospheric haze (0.15 - 0.25)
          depthAlpha = Math.max(0.14, Math.min(0.26, p.baseAlpha * (scale / 0.5)));
        } else if (p.z > 200) {
          // Foreground luminous close dust
          depthAlpha = Math.min(1.0, p.baseAlpha * Math.min(scale * 0.9, 1.3));
        }

        p.alpha = Math.max(0, depthAlpha * edgeFade);
      }

      // 4. Sort particles by Depth (Far to Near) in-place for sweep-and-prune & correct occlusion
      particles.sort((a, b) => a.z - b.z);

      // 5. Draw 3D Volumetric Struts (Constellation lines)
      // Genuine 3D Euclidean distance ensures foreground particles never falsely link to background
      const maxDistance3D = 210;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        if (
          p1.alpha <= 0.01 ||
          p1.projX < -40 ||
          p1.projX > cssWidth + 40 ||
          p1.projY < -40 ||
          p1.projY > cssHeight + 40
        ) {
          continue;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];

          // Sweep-and-prune optimization: since sorted by z, if dz >= maxDistance3D,
          // no subsequent particle can be within 3D distance!
          const dz = p2.z - p1.z;
          if (dz >= maxDistance3D) {
            break;
          }

          if (
            p2.alpha <= 0.01 ||
            p2.projX < -40 ||
            p2.projX > cssWidth + 40 ||
            p2.projY < -40 ||
            p2.projY > cssHeight + 40
          ) {
            continue;
          }

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist3D = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist3D < maxDistance3D) {
            // Midground (-200 to +200) features the strongest geometric constellation lines
            const avgZ = (p1.z + p2.z) / 2;
            const depthWeight = avgZ < -200 ? 0.35 : avgZ > 200 ? 0.55 : 1.0;
            const strutAlpha =
              (1 - dist3D / maxDistance3D) * 0.34 * Math.min(p1.alpha, p2.alpha) * depthWeight;

            if (strutAlpha > 0.015) {
              ctx.beginPath();
              ctx.moveTo(p1.projX, p1.projY);
              ctx.lineTo(p2.projX, p2.projY);
              ctx.strokeStyle = '#F59E0B';
              ctx.globalAlpha = strutAlpha;
              ctx.lineWidth = Math.max(0.4, 0.85 * ((p1.scale + p2.scale) / 2));
              ctx.stroke();
            }
          }
        }

        // Interactive Mouse Tether in 3D (cursor exists at midground plane z=0)
        if (mouse.active && !prefersReducedMotion) {
          const mouseMidScale = focalLength / cameraDistance; // scale at z=0 (0.75)
          const mouseWorldX = cam.x + (mouse.x - halfW) / mouseMidScale;
          const mouseWorldY = cam.y + (mouse.y - halfH) / mouseMidScale;
          const mouseWorldZ = 0;

          const mdx = p1.x - mouseWorldX;
          const mdy = p1.y - mouseWorldY;
          const mdz = p1.z - mouseWorldZ;
          const mDist3D = Math.sqrt(mdx * mdx + mdy * mdy + mdz * mdz);

          if (mDist3D < 190) {
            const tetherAlpha = (1 - mDist3D / 190) * 0.44 * p1.alpha;
            ctx.beginPath();
            ctx.moveTo(p1.projX, p1.projY);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = '#FBBF24';
            ctx.globalAlpha = tetherAlpha;
            ctx.lineWidth = Math.max(0.6, 1.15 * p1.scale);
            ctx.stroke();
          }
        }
      }

      // 6. Draw Particle Nodes sorted by Depth (Far to Near)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (
          p.alpha <= 0.01 ||
          p.projX < -30 ||
          p.projX > cssWidth + 30 ||
          p.projY < -30 ||
          p.projY > cssHeight + 30
        ) {
          continue;
        }

        if (p.z > 200) {
          // Foreground Star Dust with Continuous Soft Radial Bloom (Bokeh)
          // Bloom factor grows continuously from z=200 to zBound to prevent abrupt popping
          const bloomFactor = Math.min(1.0, (p.z - 200) / 280);
          const bloomRadius = Math.max(p.projRadius * (1.8 + 1.2 * bloomFactor), 6);

          const bloomGrad = ctx.createRadialGradient(
            p.projX,
            p.projY,
            0,
            p.projX,
            p.projY,
            bloomRadius
          );
          bloomGrad.addColorStop(0, p.color);
          bloomGrad.addColorStop(0.35, p.color);
          // Soft radial falloff with transparent stop matching particle hue
          bloomGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

          ctx.globalAlpha = p.alpha * 0.42 * bloomFactor;
          ctx.beginPath();
          ctx.arc(p.projX, p.projY, bloomRadius, 0, Math.PI * 2);
          ctx.fillStyle = bloomGrad;
          ctx.fill();

          // Crisp luminous core
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.projX, p.projY, p.projRadius, 0, Math.PI * 2);
          ctx.fillStyle = '#FFFBEB';
          ctx.fill();
        } else if (p.z < -200) {
          // Deep space tiny node with soft atmospheric haze
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.projX, p.projY, p.projRadius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        } else {
          // Midground crisp Vedic gold node
          ctx.globalAlpha = p.alpha;
          ctx.beginPath();
          ctx.arc(p.projX, p.projY, p.projRadius, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-100"
      aria-hidden="true"
    />
  );
}
