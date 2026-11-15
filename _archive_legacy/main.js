import * as THREE from 'three';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

gsap.registerPlugin(ScrollTrigger);

/* ═══════════════════════════════════
   SMOOTH SCROLLING
   ═══════════════════════════════════ */
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* ═══════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════ */
const nav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});

navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ═══════════════════════════════════
   CURSOR GLOW
   ═══════════════════════════════════ */
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
  let glowVisible = false;
  document.addEventListener('mousemove', (e) => {
    if (!glowVisible) { cursorGlow.style.opacity = '1'; glowVisible = true; }
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
  });
  document.addEventListener('mouseleave', () => {
    cursorGlow.style.opacity = '0'; glowVisible = false;
  });
}

/* ═══════════════════════════════════
   THREE.JS — CONSTELLATION PARTICLES
   Subtle, slow, ambient — not distracting
   ═══════════════════════════════════ */
const canvas = document.getElementById('webgl-canvas');
if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 6;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x06080d, 1);

  // Subtle bloom
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.25,  // strength — very subtle
    0.6,   // radius
    0.5    // threshold
  );
  composer.addPass(bloom);

  // Particle geometry
  const COUNT = 1200;
  const positions = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const sizes = new Float32Array(COUNT);

  const palette = [
    new THREE.Color(0x6366f1),  // indigo
    new THREE.Color(0x818cf8),  // indigo light
    new THREE.Color(0x3b82f6),  // blue
    new THREE.Color(0x9ba3b5),  // silver/neutral
  ];

  for (let i = 0; i < COUNT; i++) {
    // Distribute in a wide sphere
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 4 + Math.random() * 6;
    positions[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = r * Math.cos(phi);

    const c = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3]     = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = 0.3 + Math.random() * 0.5;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

  // Custom shader for variable-sized soft dots
  const mat = new THREE.ShaderMaterial({
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (35.0 / -mvPos.z);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.0, d) * 0.3;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  // Store initial for gentle drift
  const initPos = new Float32Array(positions);

  // Mouse interaction — gentle repel
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Scroll-driven opacity fade
  const particleOpacity = { value: 1 };
  gsap.to(particleOpacity, {
    value: 0.15,
    ease: 'none',
    scrollTrigger: {
      trigger: '#about',
      start: 'top center',
      end: 'center top',
      scrub: 1,
    },
  });

  // Animation loop
  function animate(time) {
    const t = time * 0.0001;
    const pos = geo.attributes.position.array;

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      // Gentle oscillation
      pos[i3]     = initPos[i3]     + Math.sin(t + i * 0.3) * 0.15;
      pos[i3 + 1] = initPos[i3 + 1] + Math.cos(t + i * 0.2) * 0.15;
      pos[i3 + 2] = initPos[i3 + 2] + Math.sin(t * 0.5 + i * 0.1) * 0.1;
    }
    geo.attributes.position.needsUpdate = true;

    // Very slow rotation
    particles.rotation.y = t * 0.3;
    particles.rotation.x = Math.sin(t * 0.5) * 0.05;

    // Mouse parallax on camera
    camera.position.x += (mouse.x * 0.3 - camera.position.x) * 0.02;
    camera.position.y += (mouse.y * 0.2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);

    // Scroll fade
    mat.opacity = particleOpacity.value;

    composer.render();
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);

  // Resize
  const onResize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);
}

/* ═══════════════════════════════════
   PRELOADER
   ═══════════════════════════════════ */
window.addEventListener('load', () => {
  const tl = gsap.timeline();

  tl.to('#preloader', {
    opacity: 0,
    duration: 0.8,
    delay: 0.8,
    ease: 'power2.inOut',
    onComplete: () => {
      document.getElementById('preloader')?.remove();
    }
  });

  // Hero entrance sequence
  tl.to('.hero-word', {
    y: '0%',
    duration: 1.2,
    stagger: 0.12,
    ease: 'power4.out',
  }, '-=0.3');

  tl.to('.hero-eyebrow', {
    opacity: 1,
    duration: 0.8,
    ease: 'power2.out',
  }, '-=0.6');

  tl.to('.hero-desc', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.4');

  tl.to('.hero-meta', {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.5');

  tl.to('.scroll-indicator', {
    opacity: 1,
    duration: 1,
    ease: 'power2.out',
  }, '-=0.3');
});

// Initial states for hero elements
gsap.set('.hero-desc', { opacity: 0, y: 20 });
gsap.set('.hero-meta', { opacity: 0, y: 20 });

/* ═══════════════════════════════════
   SCROLL ANIMATIONS
   ═══════════════════════════════════ */

// Section labels
gsap.utils.toArray('.section-label').forEach(el => {
  gsap.fromTo(el,
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    }
  );
});

// About section — heading + pillars
gsap.fromTo('.about-heading h2',
  { opacity: 0, y: 40 },
  { opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: '#about', start: 'top 70%' }
  }
);

gsap.fromTo('.about-lead',
  { opacity: 0, y: 20 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-lead', start: 'top 85%' }
  }
);

gsap.fromTo('.pillar',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '.about-pillars', start: 'top 80%' }
  }
);

// Ecosystem cards
gsap.fromTo('.eco-heading',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
    scrollTrigger: { trigger: '#ecosystem', start: 'top 70%' }
  }
);

gsap.fromTo('.eco-card',
  { opacity: 0, y: 40 },
  { opacity: 1, y: 0, stagger: 0.18, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: '.eco-grid', start: 'top 80%' }
  }
);

// Vision
gsap.fromTo('.vision-quote blockquote p',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
    scrollTrigger: { trigger: '#vision', start: 'top 75%' }
  }
);

gsap.fromTo('.vision-quote cite',
  { opacity: 0 },
  { opacity: 1, duration: 0.8, delay: 0.3,
    scrollTrigger: { trigger: '#vision', start: 'top 70%' }
  }
);

// Council cards
gsap.fromTo('.council-card',
  { opacity: 0, y: 20 },
  { opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.council-grid', start: 'top 80%' }
  }
);

// Campus rows
gsap.fromTo('.campus-row',
  { opacity: 0, x: -20 },
  { opacity: 1, x: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.campus-list', start: 'top 80%' }
  }
);

// CTA
gsap.fromTo('.cta-content',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
    scrollTrigger: { trigger: '#cta', start: 'top 80%' }
  }
);

/* ═══════════════════════════════════
   INTERACTIVE EFFECTS
   ═══════════════════════════════════ */

// Magnetic button
document.querySelectorAll('.btn--primary').forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.2, y: y * 0.2, duration: 0.3, ease: 'power2.out' });
  });
  btn.addEventListener('mouseleave', () => {
    gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  });
});

// Eco card hover tilt
document.querySelectorAll('.eco-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotationY: x * 6,
      rotationX: -y * 6,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 800,
    });
  });
  card.addEventListener('mouseleave', () => {
    gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
  });
});
