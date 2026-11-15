import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Smooth scroll
const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// Nav
const nav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 40);
});

navToggle?.addEventListener('click', () => navLinks?.classList.toggle('open'));
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Scroll animations
gsap.fromTo('.school-hero h1',
  { opacity: 0, y: 30 },
  { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.2 }
);

gsap.fromTo('.school-hero p, .back-link, .school-hero-label',
  { opacity: 0, y: 15 },
  { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: 'power3.out', delay: 0.4 }
);

gsap.utils.toArray('.cell-section').forEach(section => {
  gsap.fromTo(section.querySelectorAll('.cell-header, .cell-head-card, .activities-label, .activity-item'),
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: 'power3.out',
      scrollTrigger: { trigger: section, start: 'top 80%' }
    }
  );
});

gsap.fromTo('.team-card',
  { opacity: 0, y: 15 },
  { opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out',
    scrollTrigger: { trigger: '.school-team', start: 'top 80%' }
  }
);
