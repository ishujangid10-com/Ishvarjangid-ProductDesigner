import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export const ease = [0.22, 1, 0.36, 1];

/** Fade + rise when scrolled into view. */
export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Text that slides up from behind a mask, word by word. */
export function MaskText({ text, className = '', delay = 0, stagger = 0.05, as = 'span', animateOnMount = false }) {
  const Tag = as;
  const words = text.split(' ');
  const trigger = animateOnMount
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-40px' } };
  return (
    <Tag className={className} aria-label={text}>
      <motion.span {...trigger} transition={{ staggerChildren: stagger, delayChildren: delay }} aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
            <motion.span
              className="inline-block"
              variants={{ hidden: { y: '110%' }, show: { y: '0%', transition: { duration: 0.9, ease } } }}
            >
              {w}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Element that is pulled slightly toward the cursor. */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 15, mass: 0.4 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={reset} style={{ x: sx, y: sy }} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

export function SectionHead({ eyebrow, title, intro, className = '' }) {
  return (
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end ${className}`}>
      <div className="lg:col-span-8">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <h2 className="h-section mt-5">
          <MaskText text={title} />
        </h2>
      </div>
      {intro && (
        <Reveal delay={0.15} className="lg:col-span-4">
          <p className="text-[15px] leading-relaxed text-muted">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
