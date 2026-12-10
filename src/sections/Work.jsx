import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { projects, processSteps } from '../data';
import { ArrowUpRight, Close } from '../components/Icons';
import { Reveal, SectionHead, ease } from '../components/Motion';
import { ScaleBox, ProjectVisual } from '../components/Mockups';
import { getLenis } from '../scroll';

function ProjectCard({ p, index, onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const wide = index % 3 === 0;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1, ease }}
      className={`group ${wide ? 'md:col-span-2' : ''}`}
    >
      <button
        type="button"
        onClick={() => onOpen(p)}
        className="block w-full text-left"
        aria-label={`Open case study: ${p.name}`}
      >
        <div className="relative overflow-hidden rounded-[28px]" style={{ background: p.tint }}>
          <motion.div
            initial={{ clipPath: 'inset(12% 12% 12% 12% round 28px)', opacity: 0 }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)', opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1.2, ease }}
            className={`relative ${wide ? 'aspect-[16/11] md:aspect-[16/9]' : 'aspect-[16/11]'}`}
          >
            <motion.div style={{ y }} className="absolute inset-0 flex items-center justify-center">
              <div className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.035] ${wide ? 'max-w-[980px]' : ''}`}>
                <ScaleBox width={880} height={560}>
                  <ProjectVisual mock={p.mock} />
                </ScaleBox>
              </div>
            </motion.div>
          </motion.div>

          <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium backdrop-blur">
            {p.no} — {p.category}
          </span>
          <span className="absolute right-5 top-5 grid h-11 w-11 -rotate-45 place-items-center rounded-full bg-ink text-white opacity-0 transition-all duration-500 group-hover:rotate-0 group-hover:opacity-100">
            <ArrowUpRight width={18} height={18} />
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-[560px]">
            <h3 className="font-display text-[26px] font-semibold tracking-tight sm:text-[30px]">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.category} · {p.platform}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{p.description}</p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-ink px-5 py-2.5 text-sm font-medium transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
            View Case Study <ArrowUpRight width={15} height={15} />
          </span>
        </div>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.features.map((f) => (
            <li key={f} className="rounded-full bg-paper px-3 py-1 text-xs text-ink/70">{f}</li>
          ))}
        </ul>
      </button>
    </motion.article>
  );
}

function CaseStudy({ p, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const lenis = getLenis();
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const block = (title, items, numbered) => (
    <div>
      <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">{title}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((t, i) => (
          <li key={t} className="flex gap-3 text-[15px] leading-relaxed">
            <span className={`mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${numbered ? 'bg-ink text-white' : 'bg-accent-soft text-accent'}`}>
              {numbered ? i + 1 : '✓'}
            </span>
            {t}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/40 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cs-title"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.6, ease }}
        onClick={(e) => e.stopPropagation()}
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-[1100px] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white sm:rounded-[28px]"
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="sticky right-4 top-4 z-10 float-right m-4 grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition hover:bg-accent"
        >
          <Close width={18} height={18} />
        </button>

        <div className="px-6 pb-10 pt-8 sm:px-12">
          <p className="text-sm text-muted">Project {p.no} · {p.category} · {p.platform}</p>
          <h3 id="cs-title" className="mt-2 font-display text-[clamp(2rem,5vw,3.6rem)] font-semibold leading-[1] tracking-tightest">{p.name}</h3>
          <p className="mt-5 max-w-[680px] text-[17px] leading-relaxed text-ink/80">{p.description}</p>

          <div className="mt-8 grid gap-4 rounded-2xl bg-paper p-6 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">My role</p>
              <p className="mt-2 text-sm leading-relaxed">{p.role}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Platform</p>
              <p className="mt-2 text-sm">{p.platform}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Key features</p>
              <p className="mt-2 text-sm leading-relaxed">{p.features.join(' · ')}</p>
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl" style={{ background: p.tint }}>
            <ScaleBox width={880} height={560}><ProjectVisual mock={p.mock} /></ScaleBox>
          </div>

          <div className="mt-12">
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Design process</h4>
            <ol className="mt-4 grid gap-3 sm:grid-cols-5">
              {processSteps.map((s) => (
                <li key={s.no} className="rounded-2xl border border-line p-4">
                  <span className="text-xs text-accent">{s.no}</span>
                  <p className="mt-1 font-semibold">{s.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {block('UX challenges', p.challenges, true)}
            {block('Design solutions', p.solutions, false)}
          </div>

          <div className="mt-12">
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Final screens</h4>
            <p className="mt-2 text-sm text-muted">
              Representative UI recreations. Full Figma files and detailed screens are available on request or on{' '}
              <a href="https://behance.net/ishvarjangid" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Behance</a>.
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Work() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Selected Projects"
          title="Products I’ve helped shape."
          intro="A selection of mobile and web products across fintech, services, commerce, mobility, insurance, SaaS and food delivery — from research and flows to high-fidelity UI and design systems."
        />
        <div className="mt-16 grid gap-x-8 gap-y-20 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard key={p.no} p={p} index={i} onOpen={setOpen} />
          ))}
        </div>
        <Reveal className="mt-20 flex justify-center">
          <a href="https://behance.net/ishvarjangid" target="_blank" rel="noopener noreferrer" className="btn-light group !px-7 !py-4">
            See more on Behance <ArrowUpRight width={16} height={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
      <AnimatePresence>{open && <CaseStudy p={open} onClose={close} />}</AnimatePresence>
    </section>
  );
}
