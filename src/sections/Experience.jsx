import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { experience } from '../data';
import { Plus } from '../components/Icons';
import { SectionHead, ease } from '../components/Motion';

function Item({ job, index, open, toggle }) {
  const id = `exp-${index}`;
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease, delay: index * 0.06 }}
      className="relative pl-12 sm:pl-20"
    >
      <span
        className={`absolute left-[9px] top-8 h-[15px] w-[15px] rounded-full border-[3px] transition-colors duration-500 sm:left-[25px] ${
          open ? 'border-accent bg-white' : 'border-ink/20 bg-white'
        }`}
      >
        {job.current && <span className="absolute inset-[-6px] animate-ping rounded-full bg-accent/30" />}
      </span>

      <div className={`rounded-3xl border transition-all duration-500 ${open ? 'border-line bg-white shadow-lift' : 'border-transparent hover:bg-white/60'}`}>
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls={id}
          className="flex w-full items-start justify-between gap-6 p-6 text-left sm:p-8"
        >
          <div className="grid w-full gap-2 sm:grid-cols-12 sm:items-baseline">
            <p className="text-sm text-muted sm:col-span-3">
              {job.period}
              {job.current && <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-semibold text-accent">Current</span>}
            </p>
            <div className="sm:col-span-9">
              <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[28px]">{job.company}</h3>
              <p className="mt-1 text-[15px] text-muted">{job.role}</p>
            </div>
          </div>
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ${open ? 'rotate-45 border-ink bg-ink text-white' : 'border-line'}`}>
            <Plus width={16} height={16} />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.55, ease }}
              className="overflow-hidden"
            >
              <ul className="grid gap-x-8 gap-y-3 px-6 pb-8 sm:ml-[25%] sm:grid-cols-2 sm:px-8">
                {job.points.map((pt, i) => (
                  <motion.li
                    key={pt}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.04 }}
                    className="flex gap-3 text-[15px] leading-relaxed text-ink/80"
                  >
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {pt}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}

export default function Experience() {
  const [open, setOpen] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 70%'] });

  return (
    <section id="experience" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Professional Experience"
          title="Where I’ve been designing."
          intro="From graphic design and marketing creatives to end-to-end UI/UX for mobile and web products."
        />
        <div ref={ref} className="relative mt-16">
          <div className="absolute bottom-0 left-4 top-0 w-px bg-line sm:left-8" />
          <motion.div style={{ scaleY: scrollYProgress }} className="absolute bottom-0 left-4 top-0 w-px origin-top bg-accent sm:left-8" />
          <ol className="space-y-3">
            {experience.map((job, i) => (
              <Item key={job.company} job={job} index={i} open={open === i} toggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
