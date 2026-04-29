import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";

const skills = [
  { name: "HTML", value: 95 },
  { name: "CSS", value: 92 },
  { name: "JavaScript", value: 85 },
  { name: "Animation", value: 90 },
  { name: "Video Editing", value: 88 },
];

function CircularSkill({ name, value, delay }: { name: string; value: number; delay: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const r = 52;
  const c = 2 * Math.PI * r;

  return (
    <div ref={ref} className="glass group flex flex-col items-center rounded-2xl p-6 transition-all hover:-translate-y-1 hover:glow-magenta">
      <div className="relative h-32 w-32">
        <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id={`g-${name}`} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="oklch(0.86 0.18 200)" />
              <stop offset="100%" stopColor="oklch(0.7 0.28 330)" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} stroke="oklch(1 0 0 / 0.08)" strokeWidth="6" fill="none" />
          <motion.circle
            cx="60" cy="60" r={r}
            stroke={`url(#g-${name})`}
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            animate={inView ? { strokeDashoffset: c - (c * value) / 100 } : {}}
            transition={{ duration: 1.6, delay, ease: [0.22, 1, 0.36, 1] }}
            style={{ filter: "drop-shadow(0 0 6px oklch(0.86 0.18 200 / 0.6))" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: delay + 0.6 }}
            className="font-mono text-2xl font-bold text-gradient-neon"
          >
            {value}%
          </motion.span>
        </div>
      </div>
      <p className="mt-4 font-medium tracking-wide">{name}</p>
    </div>
  );
}

export function Skills() {
  return (
    <section id="skills" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">/ 02 — Skills</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Tools of the <span className="text-gradient-neon">craft</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {skills.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.08}>
              <CircularSkill {...s} delay={i * 0.15} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
