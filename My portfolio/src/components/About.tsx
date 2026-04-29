import { Reveal } from "./Reveal";
import { Sparkles, Code2, Film } from "lucide-react";
import sohamPhoto from "@/assets/soham.jpg";

const cards = [
  { icon: Code2, title: "Code", text: "I craft fast, accessible web experiences with a love for clean architecture and pixel-perfect detail." },
  { icon: Film, title: "Animation", text: "From keyframes to motion graphics — I make interfaces and stories come alive." },
  { icon: Sparkles, title: "Creativity", text: "Equal parts engineer and artist. I obsess over the small moments that make products feel premium." },
];

export function About() {
  return (
    <section id="about" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">/ 01 — About</p>
        </Reveal>

        <div className="mt-8 grid items-center gap-12 md:grid-cols-[auto,1fr] md:gap-16">
          <Reveal>
            <div className="relative mx-auto h-56 w-56 md:h-72 md:w-72">
              {/* Outer rotating neon ring */}
              <div
                className="absolute -inset-3 rounded-full opacity-70 blur-2xl"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--neon-cyan), var(--neon-magenta), var(--neon-cyan))",
                  animation: "spin 8s linear infinite",
                }}
              />
              {/* Glass frame */}
              <div className="glass-strong relative h-full w-full overflow-hidden rounded-full p-1.5 shadow-[0_0_60px_-10px_var(--neon-cyan)]">
                <div className="relative h-full w-full overflow-hidden rounded-full ring-1 ring-white/15">
                  <img
                    src={sohamPhoto}
                    alt="Portrait of Soham Mukherjee"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 20%, transparent 40%, color-mix(in oklab, var(--background) 60%, transparent) 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              A young creator turning <span className="text-gradient-neon">imagination</span> into pixels & motion.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              Hi, I'm Soham — a developer, animator, and storyteller building futuristic, premium experiences on the web.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.12}>
              <div className="glass group relative h-full overflow-hidden rounded-2xl p-8 transition-all duration-500 hover:-translate-y-2 hover:glow-cyan">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{ background: "radial-gradient(circle, var(--neon-magenta), transparent 70%)" }} />
                <div className="relative">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                    <c.icon className="h-5 w-5 text-[var(--neon-cyan)]" />
                  </div>
                  <h3 className="mb-3 font-display text-2xl font-semibold">{c.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
