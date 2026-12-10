import { motion, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';
import { processSteps } from '../data';
import { SectionHead, ease } from '../components/Motion';

const glyphs = [
  // Discover — magnifier
  <path key="d" d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14zm5 12 4 4" />,
  // Define — target
  <g key="f"><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.8" fill="currentColor" /></g>,
  // Ideate — bulb
  <path key="i" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" />,
  // Design — pen
  <path key="g" d="M4 20l1.5-5L16 4.5a2.1 2.1 0 0 1 3 3L8.5 18zM14 6.5l3 3" />,
  // Validate — check
  <g key="v"><rect x="4" y="4" width="16" height="16" rx="4" /><path d="m8.5 12 2.5 2.5 4.5-5" /></g>,
];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section id="process" className="bg-ink py-24 text-white sm:py-32">
      <div className="container-x">
        <div className="[&_.eyebrow]:text-white/60 [&_p]:text-white/60">
          <SectionHead
            eyebrow="Design Process"
            title="From real problems to refined products."
            intro="A clear, repeatable process keeps every project grounded in users and business goals — and makes sure design decisions are tested, not assumed."
          />
        </div>

        <div ref={ref} className="relative mt-20">
          {/* connecting line — horizontal on desktop, vertical on mobile */}
          <div className="absolute left-[27px] top-0 h-full w-px bg-white/15 lg:left-0 lg:top-[27px] lg:h-px lg:w-full" />
          <motion.div style={{ scaleX: progress }} className="absolute left-0 top-[27px] hidden h-px w-full origin-left bg-gradient-to-r from-accent via-[#9B5CFF] to-[#FF6FB5] lg:block" />
          <motion.div style={{ scaleY: progress }} className="absolute left-[27px] top-0 h-full w-px origin-top bg-gradient-to-b from-accent via-[#9B5CFF] to-[#FF6FB5] lg:hidden" />

          <ol className="relative grid gap-12 lg:grid-cols-5 lg:gap-6">
            {processSteps.map((s, i) => (
              <motion.li
                key={s.no}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, ease, delay: i * 0.08 }}
                className="group flex gap-6 lg:block"
              >
                <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-ink transition-colors duration-500 group-hover:border-accent group-hover:bg-accent">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {glyphs[i]}
                  </svg>
                </div>
                <div className="lg:mt-8">
                  <span className="font-display text-sm text-white/40">{s.no}</span>
                  <h3 className="mt-1 font-display text-3xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-3 max-w-[260px] text-[15px] leading-relaxed text-white/60">{s.text}</p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
