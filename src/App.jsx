import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import WorkJourney from './components/WorkJourney';
import Projects from './components/Projects';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CustomCursor, Divider, ScrollFade } from './components/Common';
import { gsap, ScrollTrigger } from './utils/gsapAnimations';

function App() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e) => {
      const anchor = e.target?.closest?.('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -64, duration: 1.0 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative bg-sand-light min-h-screen text-espresso-dark selection:bg-bronze selection:text-white">
      {/* Background Subtle Warm Grid */}
      <div className="fixed inset-0 bg-grid-pattern opacity-70 pointer-events-none z-0" />

      {/* Lightweight Radial Glows (zero blur-filter repaint cost during scroll) */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage:
            'radial-gradient(420px circle at 8% 35%, rgba(167, 93, 43, 0.08), transparent 70%), radial-gradient(420px circle at 92% 70%, rgba(198, 125, 67, 0.09), transparent 70%)',
        }}
      />

      {/* Interactive Custom Cursor */}
      <CustomCursor />

      {/* Global Stitch Navigation */}
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Divider />
        <ScrollFade><About /></ScrollFade>
        <Divider />
        <ScrollFade><Skills /></ScrollFade>
        <Divider />
        <ScrollFade><WorkJourney /></ScrollFade>
        <Divider />
        <ScrollFade><Projects /></ScrollFade>
        <Divider />
        <ScrollFade><Services /></ScrollFade>
        <Divider />
        <ScrollFade><Testimonials /></ScrollFade>
        <Divider />
        <ScrollFade><Contact /></ScrollFade>
      </main>

      <ScrollFade y={14}><Footer /></ScrollFade>
    </div>
  );
}

export default App;
