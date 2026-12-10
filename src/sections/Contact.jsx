import { motion } from 'framer-motion';
import { useState } from 'react';
import { profile, socials } from '../data';
import { ArrowUpRight, Instagram, LinkedIn, Mail, Phone, Pin, socialIcon } from '../components/Icons';
import { MaskText, Magnetic, Reveal, SectionHead, ease } from '../components/Motion';

const cards = [
  { key: 'instagram', title: 'Follow My Design Journey', handle: 'Instagram' },
  { key: 'linkedin', title: 'Let’s Connect Professionally', handle: 'linkedin.com/in/ishvarjangid' },
  { key: 'behance', title: 'Explore My Creative Projects', handle: 'behance.net/ishvarjangid' },
  { key: 'dribbble', title: 'Discover My UI Explorations', handle: 'dribbble.com/ishvarjangid' },
];

const brand = {
  linkedin: 'group-hover:bg-[#0A66C2]',
  behance: 'group-hover:bg-[#1769FF]',
  dribbble: 'group-hover:bg-[#EA4C89]',
};

export function Social() {
  const [ig, ...rest] = cards;
  return (
    <section id="social" className="bg-paper py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Social"
          title="Let’s Connect Beyond Design"
          intro="Follow my journey as I explore product design, UI/UX, creative experiments, design inspiration, and AI-powered workflows."
        />

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Instagram — featured */}
          <Reveal className="lg:col-span-6 lg:row-span-3">
            <a
              href={socials.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram — Follow My Design Journey (opens in new tab)"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[28px] p-8 text-white sm:p-10"
            >
              <div className="absolute inset-0 animate-gradient bg-[linear-gradient(130deg,#FEDA75,#FA7E1E,#D62976,#962FBF,#4F5BD5,#D62976,#FEDA75)] bg-[length:300%_300%]" />
              <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/15 blur-2xl transition-transform duration-700 group-hover:scale-125" />
              <div className="relative flex items-start justify-between">
                <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white/20 backdrop-blur transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <Instagram width={32} height={32} />
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight width={18} height={18} />
                </span>
              </div>
              <div className="relative">
                <p className="text-sm font-medium text-white/80">Instagram</p>
                <h3 className="mt-2 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1] tracking-tightest">{ig.title}</h3>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink">
                  Follow on Instagram <ArrowUpRight width={15} height={15} />
                </span>
              </div>
            </a>
          </Reveal>

          {rest.map((c, i) => {
            const Icon = socialIcon[c.key];
            return (
              <Reveal key={c.key} delay={0.1 + i * 0.08} className="lg:col-span-6">
                <a
                  href={socials[c.key].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${socials[c.key].label} — ${c.title} (opens in new tab)`}
                  className="group flex items-center gap-5 rounded-[24px] border border-line bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift"
                >
                  <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-paper transition-colors duration-500 group-hover:text-white ${brand[c.key]}`}>
                    <Icon width={24} height={24} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-muted">{socials[c.key].label}</p>
                    <h3 className="truncate text-lg font-semibold">{c.title}</h3>
                  </div>
                  <ArrowUpRight width={20} height={20} className="shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard unavailable */ }
  };
  return (
    <button type="button" onClick={copy} className="text-xs font-medium text-accent underline-offset-2 hover:underline" aria-live="polite">
      {copied ? 'Copied ✓' : 'Copy'}
    </button>
  );
}

export function Contact() {
  const info = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, extra: <CopyEmail /> },
    { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
    { icon: Pin, label: 'Location', value: profile.location },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(84,87,255,.14),transparent)]" />
      <div className="container-x relative">
        <Reveal className="flex justify-center"><span className="eyebrow">Contact</span></Reveal>
        <h2 className="mx-auto mt-6 max-w-[1100px] text-center font-display text-[clamp(2.4rem,6.4vw,6rem)] font-semibold leading-[0.98] tracking-tightest">
          <MaskText text="Have a Great Idea?" stagger={0.05} />{' '}
          <MaskText text="Let’s Design Something" delay={0.2} stagger={0.05} />{' '}
          <MaskText text="Meaningful." delay={0.4} className="text-gradient" />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-[560px] text-center text-[17px] leading-relaxed text-muted">
            I’m always excited to collaborate on interesting projects, solve design challenges, and explore new opportunities.
          </p>
        </Reveal>

        {/* animated contact button */}
        <Reveal delay={0.3} className="mt-14 flex justify-center">
          <Magnetic strength={0.4}>
            <a
              href={`mailto:${profile.email}`}
              className="group relative grid h-44 w-44 place-items-center rounded-full bg-ink text-white sm:h-52 sm:w-52"
              aria-label={`Send me an email at ${profile.email}`}
            >
              <span className="absolute inset-0 rounded-full bg-accent transition-transform duration-700 ease-out [transform:scale(0)] group-hover:[transform:scale(1)]" />
              <span className="absolute inset-[-10px] animate-[spin_14s_linear_infinite] rounded-full border border-dashed border-ink/20" />
              <span className="relative flex flex-col items-center gap-2 text-center text-[15px] font-medium">
                <Mail width={26} height={26} />
                Send Me<br />an Email
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <a href={`mailto:${profile.email}`} className="btn-dark !px-6 !py-3.5"><Mail width={16} height={16} /> Send Me an Email</a>
          </Magnetic>
          <Magnetic>
            <a href={socials.linkedin.href} target="_blank" rel="noopener noreferrer" className="btn-light !px-6 !py-3.5 hover:!border-[#0A66C2] hover:!text-[#0A66C2]">
              <LinkedIn width={15} height={15} /> Connect on LinkedIn
            </a>
          </Magnetic>
          <Magnetic>
            <a href={socials.instagram.href} target="_blank" rel="noopener noreferrer" className="btn !px-6 !py-3.5 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white transition-opacity hover:opacity-90">
              <Instagram width={16} height={16} /> Follow on Instagram
            </a>
          </Magnetic>
        </div>

        <div className="mx-auto mt-16 grid max-w-[1000px] gap-4 sm:grid-cols-3">
          {info.map(({ icon: Icon, label, value, href, extra }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease, delay: i * 0.08 }}
              className="rounded-[22px] border border-line bg-white p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-accent"><Icon width={19} height={19} /></span>
                {extra}
              </div>
              <p className="mt-5 text-xs uppercase tracking-[0.2em] text-muted">{label}</p>
              {href ? (
                <a href={href} className="mt-1 block break-all text-[15px] font-semibold hover:text-accent">{value}</a>
              ) : (
                <p className="mt-1 text-[15px] font-semibold">{value}</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          {Object.entries(socials).map(([k, s]) => {
            const Icon = socialIcon[k];
            return (
              <a key={k} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.label} (opens in new tab)`} className="grid h-12 w-12 place-items-center rounded-full border border-line bg-white transition hover:-translate-y-1 hover:border-ink">
                <Icon width={19} height={19} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
