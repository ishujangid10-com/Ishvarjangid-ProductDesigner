import { profile, socials } from '../data';
import { ArrowUpRight, socialIcon } from '../components/Icons';
import { scrollToId } from '../scroll';

const pages = [
  ['home', 'Home'],
  ['about', 'About'],
  ['work', 'Work'],
  ['contact', 'Contact'],
];

export default function Footer() {
  const go = (id) => (e) => {
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x pt-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="font-display text-xl font-semibold tracking-[0.08em]">ISHVAR JANGID</p>
            <p className="mt-2 text-sm text-muted">{profile.title}</p>
            <p className="mt-6 max-w-[360px] font-display text-2xl font-medium leading-snug tracking-tight">“Designed with curiosity, creativity &amp; purpose.”</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Pages</p>
            <ul className="mt-4 space-y-2.5">
              {pages.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={go(id)} className="text-[15px] transition-colors hover:text-accent">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-xs uppercase tracking-[0.2em] text-muted">Social</p>
            <ul className="mt-4 space-y-2.5">
              {Object.entries(socials).map(([k, s]) => {
                const Icon = socialIcon[k];
                return (
                  <li key={k}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 text-[15px] transition-colors hover:text-accent">
                      <Icon width={16} height={16} />
                      {s.label}
                      <ArrowUpRight width={13} height={13} className="opacity-0 transition-opacity group-hover:opacity-100" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <p aria-hidden className="mt-16 select-none overflow-hidden whitespace-nowrap text-center font-display text-[clamp(2.5rem,11.5vw,11.5rem)] font-semibold leading-[0.8] tracking-tightest text-paper [-webkit-text-stroke:1px_#E6E6E1]">
          ISHVAR JANGID
        </p>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-7 text-sm text-muted sm:flex-row">
          <p>Copyright © 2026 Ishvar Jangid. All Rights Reserved.</p>
          <button type="button" onClick={() => scrollToId('home')} className="inline-flex items-center gap-2 hover:text-ink">
            Back to top <span className="grid h-8 w-8 -rotate-45 place-items-center rounded-full border border-line"><ArrowUpRight width={13} height={13} /></span>
          </button>
        </div>
      </div>
    </footer>
  );
}
