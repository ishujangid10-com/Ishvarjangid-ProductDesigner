import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../data';
import { ArrowRight, Download, Pin } from '../components/Icons';
import { MaskText, Magnetic, ease } from '../components/Motion';
import { Browser, Phone, ScaleBox, WalletScreen, AdminWeb, SendMoneyScreen } from '../components/Mockups';
import { scrollToId } from '../scroll';

const START = 1.05; // after intro curtain

function Layer({ mx, my, depth, className, children, float = 0, delay = 0 }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y }} className={`absolute ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.2, ease, delay: START + 0.3 + delay }}
      >
        <motion.div animate={float ? { y: [0, -float, 0] } : undefined} transition={{ duration: 6 + depth * 2, repeat: Infinity, ease: 'easeInOut' }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

function HeroVisual() {
  const mx0 = useMotionValue(0);
  const my0 = useMotionValue(0);
  const mx = useSpring(mx0, { stiffness: 60, damping: 18 });
  const my = useSpring(my0, { stiffness: 60, damping: 18 });

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx0.set(((e.clientX - r.left) / r.width - 0.5) * 40);
    my0.set(((e.clientY - r.top) / r.height - 0.5) * 40);
  };

  return (
    <div onMouseMove={onMove} onMouseLeave={() => { mx0.set(0); my0.set(0); }} aria-hidden className="relative">
      <ScaleBox width={640} height={600}>
        {/* soft gradient glow */}
        <div className="absolute left-[80px] top-[60px] h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(84,87,255,.22),rgba(155,92,255,.10)_45%,transparent_70%)] blur-2xl" />

        {/* 3D shapes */}
        <Layer mx={mx} my={my} depth={1.4} float={14} className="left-[8px] top-[40px]">
          <div className="h-[92px] w-[92px] rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff,#B8B9FF_35%,#5457FF_70%,#2B2DB8)] shadow-[0_30px_50px_-15px_rgba(84,87,255,.6)]" />
        </Layer>
        <Layer mx={mx} my={my} depth={-1.1} float={10} className="right-[6px] top-[8px]">
          <div className="h-[70px] w-[70px] rotate-12 rounded-[22px] bg-[linear-gradient(140deg,#FFE9A8,#FFB37A_55%,#FF7A59)] shadow-[0_24px_40px_-14px_rgba(255,122,89,.6),inset_-6px_-8px_14px_rgba(0,0,0,.12),inset_6px_6px_12px_rgba(255,255,255,.6)]" />
        </Layer>
        <Layer mx={mx} my={my} depth={1.8} float={12} className="bottom-[20px] right-[40px]">
          <div className="h-[86px] w-[86px] rounded-full border-[18px] border-[#171717] shadow-[inset_0_6px_10px_rgba(255,255,255,.25),0_24px_40px_-14px_rgba(23,23,23,.5)]" />
        </Layer>

        {/* Dashboard */}
        <Layer mx={mx} my={my} depth={0.35} className="left-[30px] top-[120px]">
          <Browser url="admin.portal" className="h-[330px] w-[470px]"><AdminWeb /></Browser>
        </Layer>

        {/* Phones */}
        <Layer mx={mx} my={my} depth={0.8} float={8} delay={0.15} className="right-[36px] top-[80px] z-10">
          <Phone><WalletScreen /></Phone>
        </Layer>
        <Layer mx={mx} my={my} depth={0.6} float={6} delay={0.25} className="left-[220px] top-[300px] z-10">
          <Phone className="origin-top-left scale-[.62]"><SendMoneyScreen /></Phone>
        </Layer>

        {/* Floating cards */}
        <Layer mx={mx} my={my} depth={1.2} float={9} delay={0.4} className="left-0 top-[400px] z-20">
          <div className="flex items-center gap-3 rounded-2xl bg-white/90 p-3 pr-5 shadow-lift backdrop-blur">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-50 text-emerald-600">✓</div>
            <div>
              <p className="text-[12px] font-semibold">Design system synced</p>
              <p className="text-[10px] text-muted">Components · Styles · Tokens</p>
            </div>
          </div>
        </Layer>
        <Layer mx={mx} my={my} depth={-0.9} float={7} delay={0.5} className="right-[0px] top-[470px] z-20">
          <div className="rounded-2xl bg-white/90 p-3 shadow-lift backdrop-blur">
            <p className="mb-2 text-[10px] font-medium text-muted">Palette</p>
            <div className="flex gap-1.5">
              {['#171717', '#5457FF', '#9B5CFF', '#FF7A59', '#F8F8F6'].map((c) => (
                <i key={c} className="h-6 w-6 rounded-full ring-1 ring-black/5" style={{ background: c }} />
              ))}
            </div>
          </div>
        </Layer>
        <Layer mx={mx} my={my} depth={-1.4} float={10} delay={0.6} className="left-[150px] top-[48px] z-20">
          <div className="flex items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-4 text-white shadow-lift">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-accent text-[11px]">✦</span>
            <span className="text-[11px] font-medium">Interactive prototype</span>
          </div>
        </Layer>
        {/* cursor */}
        <Layer mx={mx} my={my} depth={2.2} delay={0.7} className="left-[400px] top-[250px] z-30">
          <div className="flex items-start">
            <svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 3l7 18 2.5-7.5L21 11z" fill="#5457FF" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
            <span className="mt-4 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold text-white">Ishvar</span>
          </div>
        </Layer>
      </ScaleBox>
    </div>
  );
}

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const yVis = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const [isLg, setIsLg] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const on = () => setIsLg(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  const tags = ['Product Designer', 'UI/UX Designer'];

  return (
    <section id="home" ref={ref} className="relative overflow-hidden pb-20 pt-24 sm:pb-24 sm:pt-28 lg:pb-[max(6rem,9vw)] lg:pt-32">
      {/* background grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#F1F1EE_1px,transparent_1px),linear-gradient(to_bottom,#F1F1EE_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />

      {/* subtle personal-branding watermark */}
      <motion.p
        aria-hidden
        initial={{ opacity: 0, y: '45%' }}
        animate={{ opacity: 1, y: '18%' }}
        transition={{ duration: 1.4, ease, delay: START + 0.4 }}
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden whitespace-nowrap text-center font-display text-[clamp(3rem,12vw,12rem)] font-medium uppercase leading-[0.78] tracking-tightest text-ink/[0.05]"
      >
        Ishvar Jangid
      </motion.p>

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <motion.div style={isLg ? { y: yText, opacity: fade } : undefined} className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: START }}
            className="eyebrow"
          >
            Hello, I’m Ishvar Jangid
          </motion.p>

          <h1 className="mt-5 max-w-[620px] font-display text-[clamp(2.1rem,6vw,3rem)] lg:text-[clamp(2.6rem,3.9vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
            <MaskText animateOnMount delay={START + 0.1} stagger={0.06} text="Designing Digital Experiences That Feel" />{' '}
            <MaskText animateOnMount delay={START + 0.45} stagger={0.06} className="text-gradient" text="Simple, Smart" />{' '}
            <MaskText animateOnMount delay={START + 0.6} stagger={0.06} text="& Meaningful." />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: START + 0.8 }}
            className="mt-5 max-w-[520px] text-[16px] leading-relaxed text-muted sm:text-[17px]"
          >
            I’m a UI/UX & Product Designer transforming complex problems into intuitive digital experiences through research, strategy, and thoughtful design.
          </motion.p>

          <motion.ul
            initial="h"
            animate="s"
            transition={{ staggerChildren: 0.07, delayChildren: START + 0.95 }}
            className="mt-6 flex flex-wrap gap-2"
          >
            {tags.map((t) => (
              <motion.li key={t} variants={{ h: { opacity: 0, y: 10 }, s: { opacity: 1, y: 0 } }} className="chip">{t}</motion.li>
            ))}
            <motion.li variants={{ h: { opacity: 0, y: 10 }, s: { opacity: 1, y: 0 } }} className="chip">
              <Pin width={13} height={13} /> Jaipur, India
            </motion.li>
            <motion.li variants={{ h: { opacity: 0, y: 10 }, s: { opacity: 1, y: 0 } }} className="chip border-emerald-200 bg-emerald-50 text-emerald-800">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Open to Opportunities
            </motion.li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: START + 1.1 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a href="#work" onClick={(e) => { e.preventDefault(); scrollToId('work'); }} className="btn-dark group !px-7 !py-4">
                Explore My Work
                <ArrowRight width={16} height={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href={profile.resume} download className="btn-light group !px-7 !py-4">
                Download Resume
                <Download width={16} height={16} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: START + 1.3, duration: 1 }}
            className="mt-8 flex gap-10 border-t border-line pt-5"
          >
            {[['3+', 'Years UI/UX design'], ['5+', 'Years digital design']].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-3xl font-semibold tracking-tight">{n}</p>
                <p className="mt-1 text-xs text-muted">{l}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div style={isLg ? { y: yVis } : undefined} className="mx-auto w-full max-w-[560px] lg:col-span-6 lg:max-w-[540px]">
          <HeroVisual />
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted lg:flex"
        aria-label="Scroll to About section"
      >
        <span className="flex h-9 w-[22px] justify-center rounded-full border border-ink/25 pt-1.5">
          <span className="h-1.5 w-1 animate-scrolldot rounded-full bg-ink" />
        </span>
        Scroll
      </motion.button>
    </section>
  );
}
