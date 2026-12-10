import { useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Lenis from 'lenis';
import { setLenis } from './scroll';
import { ease } from './components/Motion';
import Header from './components/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Work from './sections/Work';
import Process from './sections/Process';
import Experience from './sections/Experience';
import Skills from './sections/Skills';
import { Social, Contact } from './sections/Contact';
import Footer from './sections/Footer';

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-accent via-[#9B5CFF] to-[#FF6FB5]" />;
}

/** Page-load transition: a curtain with the wordmark that lifts away. */
function Intro() {
  return (
    <motion.div
      aria-hidden
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.55 }}
      className="pointer-events-none fixed inset-0 z-[80] grid place-items-center bg-ink"
    >
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease }} className="flex items-center gap-3 text-white">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-white text-sm font-bold text-ink">IJ</span>
        <span className="font-display text-lg font-semibold tracking-[0.12em]">ISHVAR JANGID</span>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    setLenis(lenis);
    let raf;
    const loop = (t) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Intro />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <Process />
        <Experience />
        <Skills />
        <Social />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
