import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { profile } from '../data';
import { ArrowUpRight, Sparkle } from '../components/Icons';
import { MaskText, Magnetic, Reveal, ease } from '../components/Motion';
import { scrollToId } from '../scroll';

const labels = ['User Research', 'Wireframes', 'Prototyping', 'Design Systems', 'Figma', 'Interaction Design', 'Accessibility', 'Usability Testing'];

const highlights = [
  ['3+', 'years of hands-on UI/UX'],
  ['5+', 'years in digital design'],
  ['6', 'product domains'],
];

function Portrait() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const rot = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      className="relative mx-auto aspect-[4/5] w-full max-w-[460px]"
    >
      {/* the in-view trigger sits on this unclipped wrapper; a fully clipped element never reports as visible */}
      <motion.div
        variants={{
          hidden: { clipPath: 'inset(100% 0% 0% 0% round 32px)' },
          show: { clipPath: 'inset(0% 0% 0% 0% round 32px)', transition: { duration: 1.3, ease } },
        }}
        className="absolute inset-0 overflow-hidden rounded-[32px] bg-paper"
      >
        {/* Portrait — subtle parallax inside a slightly oversized frame so the edges never show */}
        <motion.div style={{ y }} className="absolute inset-x-0 -bottom-[6%] -top-[6%]">
          <motion.img
            src="/ishvar-jangid.webp"
            alt="Portrait of Ishvar Jangid, UI/UX and Product Designer, smiling at his desk"
            width="1200"
            height="1600"
            loading="lazy"
            decoding="async"
            variants={{ hidden: { scale: 1.12 }, show: { scale: 1, transition: { duration: 1.6, ease } } }}
            className="h-full w-full object-cover object-[50%_30%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
        </motion.div>
        <motion.div style={{ rotate: rot }} className="absolute right-6 top-6 grid h-20 w-20 place-items-center">
          <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite]">
            <defs><path id="c" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" /></defs>
            <text fontSize="10.5" letterSpacing="3" fill="#171717"><textPath href="#c">PRODUCT • UI/UX • DESIGNER • </textPath></text>
          </svg>
          <Sparkle width={18} height={18} className="text-accent" />
        </motion.div>
        <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/85 px-4 py-3 backdrop-blur">
          <div>
            <p className="text-sm font-semibold">{profile.name}</p>
            <p className="text-xs text-muted">{profile.location}</p>
          </div>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-medium text-accent">Figma-first</span>
        </div>
      </motion.div>

      {/* floating labels */}
      {labels.slice(0, 4).map((l, i) => (
        <motion.span
          key={l}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease, delay: 0.6 + i * 0.12 }}
          className={`chip absolute shadow-soft ${['-left-4 top-[18%]', '-right-3 top-[42%]', '-left-6 top-[62%] !bg-ink !text-white !border-ink', '-right-5 top-[10%] hidden sm:inline-flex'][i]}`}
        >
          <motion.span animate={{ y: [0, -5, 0] }} transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut' }} className="flex items-center gap-1.5">
            <i className={`h-1.5 w-1.5 rounded-full ${i === 2 ? 'bg-accent' : 'bg-ink'}`} />
            {l}
          </motion.span>
        </motion.span>
      ))}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative bg-paper pt-24 sm:pt-32">
      <div className="container-x">
        <Reveal><span className="eyebrow">A Little About Me</span></Reveal>
        <h2 className="mt-6 max-w-[1100px] font-display text-[clamp(2rem,4.6vw,4.2rem)] font-semibold leading-[1.04] tracking-tightest">
          <MaskText text="Good design isn’t just about how things look." stagger={0.04} />{' '}
          <MaskText text="It’s about how things work." className="text-muted" delay={0.3} stagger={0.04} />
        </h2>

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            {profile.summary.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className={`leading-relaxed ${i === 0 ? 'text-xl text-ink sm:text-[22px]' : 'mt-5 text-[16px] text-muted'}`}>{p}</p>
              </Reveal>
            ))}

            <Reveal delay={0.2}>
              <ul className="mt-9 flex flex-wrap gap-2" aria-label="Focus areas">
                {labels.map((l, i) => (
                  <motion.li
                    key={l}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.5, ease }}
                    whileHover={{ y: -3 }}
                    className="chip cursor-default transition-colors hover:border-accent hover:text-accent"
                  >
                    {l}
                  </motion.li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.25}>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
                {highlights.map(([n, l]) => (
                  <div key={l}>
                    <dt className="sr-only">{l}</dt>
                    <dd className="font-display text-4xl font-semibold tracking-tight">{n}</dd>
                    <dd className="mt-1 text-xs leading-snug text-muted">{l}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.3}>
              <Magnetic className="mt-10">
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToId('contact'); }} className="btn-dark group !px-7 !py-4">
                  Let’s Connect
                  <ArrowUpRight width={16} height={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </Magnetic>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Portrait />
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative mt-24 overflow-hidden border-y border-line bg-white py-6 sm:mt-32" aria-hidden>
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-[clamp(1.8rem,4vw,3.2rem)] font-semibold tracking-tightest">
          {[0, 1].map((k) => (
            <div key={k} className="flex items-center gap-12">
              {['Fintech', 'E-commerce', 'Food Delivery', 'Laundry Service', 'Insurance', 'Cab Booking', 'SaaS Dashboards'].map((t) => (
                <span key={t} className="flex items-center gap-12">
                  {t}
                  <Sparkle width={26} height={26} className="text-accent" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
