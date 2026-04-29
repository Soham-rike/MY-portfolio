import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { ParticlesBg } from "./ParticlesBg";
import { TypingText } from "./TypingText";
import heroBg from "@/assets/hero-bg.jpg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  return (
    <section ref={ref} id="hero" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src={heroBg}
          alt=""
          width={1920}
          height={1080}
          className="h-full w-full object-cover opacity-60"
        />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="absolute inset-0 grid-bg opacity-40" />
      </motion.div>

      <ParticlesBg density={70} />

      {/* Glow blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full" style={{ background: "var(--neon-cyan)", filter: "blur(120px)", opacity: 0.25, animation: "pulse-glow 5s ease-in-out infinite" }} />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-1/4 h-[460px] w-[460px] rounded-full" style={{ background: "var(--neon-magenta)", filter: "blur(120px)", opacity: 0.22, animation: "pulse-glow 7s ease-in-out infinite" }} />

      <motion.div style={{ opacity }} className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--neon-cyan)]/30 bg-[var(--neon-cyan)]/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--neon-cyan)]"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--neon-cyan)]" />
          Available for projects · 2026
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl font-bold leading-[0.95] tracking-tight md:text-8xl lg:text-[9rem]"
        >
          <span className="block text-foreground">Soham</span>
          <span className="block text-gradient">Mukherjee</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="mt-6 text-lg text-muted-foreground md:text-xl"
        >
          <TypingText phrases={["Creative Developer", "Animator", "Future Innovator"]} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.6 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-magenta)] px-7 py-3.5 text-sm font-semibold text-background transition-all hover:scale-105 hover:shadow-[0_0_40px_oklch(0.86_0.18_200/0.6)]"
          >
            View Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#contact"
            className="neon-border group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-foreground transition-all hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground"
      >
        <div className="flex flex-col items-center gap-2">
          Scroll
          <div className="h-10 w-px bg-gradient-to-b from-[var(--neon-cyan)] to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
