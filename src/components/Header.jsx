import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { nav, socials, profile } from '../data';
import { Instagram, LinkedIn, ArrowUpRight, socialIcon } from './Icons';
import { Magnetic, ease } from './Motion';
import { scrollToId } from '../scroll';

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

const ids = nav.map((n) => n.id);
const sectionToNav = { process: 'work', education: 'skills', social: 'contact' };

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const raw = useActiveSection([...ids, 'process', 'education', 'social']);
  const active = sectionToNav[raw] || raw;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }, [open]);

  const go = (id) => (e) => {
    e.preventDefault();
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease, delay: 0.9 }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'border-b border-line/80 bg-white/75 backdrop-blur-xl' : 'border-b border-transparent bg-white/0'
        }`}
      >
        <div className="container-x flex h-[72px] items-center justify-between">
          <a href="#home" onClick={go('home')} className="group flex items-center gap-2.5" aria-label="Ishvar Jangid — home">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-ink text-[11px] font-bold text-white transition-colors group-hover:bg-accent">IJ</span>
            <span className="font-display text-[15px] font-semibold tracking-[0.08em]">ISHVAR JANGID</span>
          </a>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1 rounded-full border border-line/80 bg-white/70 p-1 backdrop-blur">
              {nav.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    onClick={go(n.id)}
                    aria-current={active === n.id ? 'true' : undefined}
                    className={`relative block rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${active === n.id ? 'text-white' : 'text-ink/70 hover:text-ink'}`}
                  >
                    {active === n.id && (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                    )}
                    <span className="relative">{n.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={socials.instagram.href} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in new tab)" className="hidden h-10 w-10 place-items-center rounded-full border border-line bg-white transition hover:border-transparent hover:bg-gradient-to-tr hover:from-[#FEDA75] hover:via-[#D62976] hover:to-[#4F5BD5] hover:text-white sm:grid">
              <Instagram width={17} height={17} />
            </a>
            <a href={socials.linkedin.href} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in new tab)" className="hidden h-10 w-10 place-items-center rounded-full border border-line bg-white transition hover:border-[#0A66C2] hover:bg-[#0A66C2] hover:text-white sm:grid">
              <LinkedIn width={16} height={16} />
            </a>
            <Magnetic className="hidden sm:inline-block">
              <a href="#contact" onClick={go('contact')} className="btn-dark !py-2.5">
                Let’s Talk <ArrowUpRight width={15} height={15} />
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-white lg:hidden"
            >
              <span className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-300 ${open ? 'rotate-45' : '-translate-y-[3px]'}`} />
              <span className={`absolute h-[1.5px] w-4 bg-white transition-transform duration-300 ${open ? '-rotate-45' : 'translate-y-[3px]'}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease }}
            className="fixed inset-0 z-40 flex flex-col bg-white px-6 pb-8 pt-28 lg:hidden"
          >
            <nav aria-label="Mobile">
              <ul className="space-y-1">
                {nav.map((n, i) => (
                  <li key={n.id} className="overflow-hidden">
                    <motion.a
                      href={`#${n.id}`}
                      onClick={go(n.id)}
                      initial={{ y: '100%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '100%' }}
                      transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.05 }}
                      className={`flex items-baseline gap-4 font-display text-[44px] font-semibold leading-[1.15] tracking-tightest ${active === n.id ? 'text-accent' : ''}`}
                    >
                      <span className="text-xs font-medium tracking-normal text-muted">0{i + 1}</span>
                      {n.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.5 } }} exit={{ opacity: 0 }} className="mt-auto space-y-5">
              <a href={`mailto:${profile.email}`} className="block text-lg font-medium underline decoration-line underline-offset-4">{profile.email}</a>
              <div className="flex gap-2">
                {Object.entries(socials).map(([k, s]) => {
                  const Icon = socialIcon[k];
                  return (
                    <a key={k} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in new tab)`} className="grid h-12 w-12 place-items-center rounded-full border border-line">
                      <Icon />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
