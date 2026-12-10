import { motion } from 'framer-motion';
import { skills, education } from '../data';
import { AiIcon, GradCap, ToolsIcon, UxIcon } from '../components/Icons';
import { Reveal, SectionHead, ease } from '../components/Motion';

const icons = { ux: UxIcon, tools: ToolsIcon, ai: AiIcon };
const accents = {
  ux: 'from-[#EEEEFF] to-white',
  tools: 'from-[#FFF1E8] to-white',
  ai: 'from-[#F3EAFF] to-white',
};

function SkillCard({ s, index }) {
  const Icon = icons[s.icon];
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`group relative overflow-hidden rounded-[28px] border border-line bg-gradient-to-b ${accents[s.icon]} p-7 shadow-soft transition-shadow duration-500 hover:shadow-lift sm:p-8 ${
        s.icon === 'ux' ? 'lg:row-span-2' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <motion.span
          whileHover={{ rotate: -12, scale: 1.08 }}
          transition={{ type: 'spring', stiffness: 300, damping: 12 }}
          className="grid h-14 w-14 place-items-center rounded-2xl bg-ink text-white transition-colors duration-500 group-hover:bg-accent"
        >
          <Icon width={24} height={24} />
        </motion.span>
        <span className="font-display text-sm text-muted">{String(s.items.length).padStart(2, '0')} skills</span>
      </div>
      <h3 className="mt-8 font-display text-[28px] font-semibold tracking-tight">{s.group}</h3>
      <motion.ul
        initial="h"
        whileInView="s"
        viewport={{ once: true }}
        transition={{ staggerChildren: 0.035, delayChildren: 0.2 }}
        className="mt-6 flex flex-wrap gap-2"
      >
        {s.items.map((it) => (
          <motion.li
            key={it}
            variants={{ h: { opacity: 0, scale: 0.85 }, s: { opacity: 1, scale: 1 } }}
            className="cursor-default rounded-full border border-line bg-white px-3.5 py-2 text-[13px] font-medium transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
          >
            {it}
          </motion.li>
        ))}
      </motion.ul>
    </motion.article>
  );
}

export default function Skills() {
  return (
    <>
      <section id="skills" className="py-24 sm:py-32">
        <div className="container-x">
          <SectionHead
            eyebrow="Skills & Expertise"
            title="Craft, tools & AI-assisted workflow."
            intro="A product-design foundation built on research and systems thinking, supported by modern tools and AI to move from idea to prototype faster."
          />
          <div className="mt-16 grid gap-5 lg:grid-cols-2">
            {skills.map((s, i) => (
              <SkillCard key={s.group} s={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="pb-24 sm:pb-32">
        <div className="container-x">
          <div className="grid gap-10 border-t border-line pt-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal><span className="eyebrow">Education</span></Reveal>
              <Reveal delay={0.1}>
                <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1] tracking-tightest">Learning &amp; foundations.</h2>
              </Reveal>
            </div>
            <ol className="divide-y divide-line lg:col-span-8">
              {education.map((e, i) => (
                <Reveal as="li" key={e.degree} delay={i * 0.08} className="group flex items-center gap-5 py-6 first:pt-0">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-paper transition-colors duration-500 group-hover:bg-accent group-hover:text-white">
                    <GradCap width={22} height={22} />
                  </span>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{e.degree}</h3>
                    <p className="text-sm text-muted">{e.school}</p>
                  </div>
                  <span className="font-display text-sm text-muted">{e.years}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
