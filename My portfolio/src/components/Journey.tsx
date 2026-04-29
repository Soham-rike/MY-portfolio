import { Reveal } from "./Reveal";

const items = [
  { year: "2022", title: "First lines of code", text: "Discovered HTML/CSS — built tiny experimental pages and never stopped." },
  { year: "2023", title: "Diving into Animation", text: "Started exploring motion design, After Effects and frame-by-frame storytelling." },
  { year: "2024", title: "Full-stack curiosity", text: "Picked up JavaScript, React, and built interactive UIs with smooth motion." },
  { year: "2025", title: "Shipping creative work", text: "Combined editing, animation and code into polished portfolio-grade projects." },
  { year: "2026", title: "Future Innovator", text: "Building immersive experiences — leaning into 3D, AI and creative tooling." },
];

export function Journey() {
  return (
    <section id="journey" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">/ 04 — Journey</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            The <span className="text-gradient-neon">timeline</span>.
          </h2>
        </Reveal>

        <div className="relative mt-16">
          <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--neon-cyan)] via-[var(--neon-magenta)] to-transparent md:left-1/2" />
          <ul className="space-y-12">
            {items.map((it, i) => (
              <li key={it.year} className={`relative flex flex-col gap-4 md:flex-row ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                <Reveal y={20} className="flex-1">
                  <div className={`glass rounded-2xl p-6 transition-all hover:glow-cyan md:max-w-md ${i % 2 === 0 ? "md:ml-auto" : ""}`}>
                    <p className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--neon-magenta)]">{it.year}</p>
                    <h3 className="mt-2 font-display text-xl font-semibold">{it.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{it.text}</p>
                  </div>
                </Reveal>
                <div className="absolute left-4 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--neon-cyan)] md:left-1/2" style={{ boxShadow: "var(--shadow-neon-cyan)" }} />
                <div className="hidden flex-1 md:block" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
