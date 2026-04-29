import { Reveal } from "./Reveal";
import { ArrowUpRight, X, Check } from "lucide-react";
import ecom from "@/assets/project-ecommerce.jpg";
import anim from "@/assets/project-animation.jpg";
import vid from "@/assets/project-video.jpg";
import ttt from "@/assets/project-tictactoe.jpg";
import school from "@/assets/project-school.jpg";
import { useEffect, useRef, useState, type MouseEvent } from "react";

type Project = {
  title: string;
  category: string;
  desc: string;
  img: string;
  tags: string[];
  screenshots: string[];
  features: string[];
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Nova Commerce",
    category: "E-commerce",
    desc: "Premium dark-mode storefront with neon micro-interactions.",
    img: ecom,
    tags: ["React", "Stripe", "Motion"],
    screenshots: [ecom, anim, vid],
    features: [
      "Dark-mode product catalog with neon hover states",
      "Stripe checkout with saved payment methods",
      "Animated cart drawer and order tracking",
      "Fully responsive across mobile and desktop",
    ],
    stack: ["React", "TypeScript", "Tailwind", "Stripe", "Framer Motion"],
  },
  {
    title: "Echo Reels",
    category: "Animation",
    desc: "Series of motion graphic shorts blending sound and color.",
    img: anim,
    tags: ["After Effects", "3D", "Sound"],
    screenshots: [anim, vid, ecom],
    features: [
      "Original motion graphic shorts (15s–60s)",
      "Custom sound design synced to keyframes",
      "3D camera moves and procedural textures",
      "Color-graded for cinematic delivery",
    ],
    stack: ["After Effects", "Cinema 4D", "Audition", "Photoshop"],
  },
  {
    title: "Cinema Cut",
    category: "Video Editing",
    desc: "Cinematic edits for creators — color graded and pace-tuned.",
    img: vid,
    tags: ["Premiere", "DaVinci", "Color"],
    screenshots: [vid, anim, ecom],
    features: [
      "Multi-cam edits with rhythmic pacing",
      "DaVinci color grading and LUT design",
      "Sound mixing and noise reduction",
      "Title cards and lower-third animations",
    ],
    stack: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
  },
  {
    title: "Tic Tac Toe",
    category: "Web Game",
    desc: "Classic two-player game built with vanilla JS, HTML & CSS.",
    img: ttt,
    tags: ["HTML", "CSS", "JavaScript"],
    screenshots: [ttt, school, ecom],
    features: [
      "Two-player turn-based logic with win detection",
      "Animated cell reveals and winning line",
      "Responsive grid layout for mobile",
      "Score tracking across rounds",
    ],
    stack: ["HTML5", "CSS3", "Vanilla JavaScript"],
  },
  {
    title: "Pride of India School",
    category: "Website",
    desc: "Animated school site with gradient hero and gallery transitions.",
    img: school,
    tags: ["Tailwind", "HTML", "Animation"],
    screenshots: [school, ecom, anim],
    features: [
      "Animated gradient hero with parallax",
      "Gallery with smooth image transitions",
      "Sectioned about, faculty and admissions pages",
      "Mobile-first responsive layout",
    ],
    stack: ["HTML", "Tailwind CSS", "JavaScript"],
  },
];

function TiltCard({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      className="cursor-pointer transition-transform duration-300 will-change-transform"
    >
      {children}
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-xl" />
      <div
        className="glass-strong relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 animate-scale-in"
        style={{ boxShadow: "0 0 80px -20px var(--neon-cyan)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full glass-strong border border-white/10 transition-all hover:scale-110 hover:border-[var(--neon-cyan)]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl">
          <img
            src={project.screenshots[active]}
            alt={`${project.title} screenshot ${active + 1}`}
            className="h-full w-full object-cover transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex gap-2">
            {project.screenshots.map((s, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-14 w-20 overflow-hidden rounded-md border transition-all ${
                  i === active
                    ? "border-[var(--neon-cyan)] shadow-[0_0_20px_-4px_var(--neon-cyan)]"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <img src={s} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 md:p-8">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[var(--neon-magenta)]">
            {project.category}
          </p>
          <h3 className="mt-2 font-display text-3xl font-bold md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 text-muted-foreground">{project.desc}</p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--neon-cyan)]">
                / Key Features
              </h4>
              <ul className="mt-4 space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--neon-cyan)]/10 border border-[var(--neon-cyan)]/30">
                      <Check className="h-3 w-3 text-[var(--neon-cyan)]" />
                    </span>
                    <span className="text-foreground/90">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--neon-magenta)]">
                / Tech Stack
              </h4>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-foreground/90 transition-all hover:border-[var(--neon-magenta)] hover:shadow-[0_0_15px_-4px_var(--neon-magenta)]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">/ 03 — Projects</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Selected <span className="text-gradient-neon">work</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <TiltCard onClick={() => setOpen(p)}>
                <article className="glass group relative overflow-hidden rounded-2xl">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={p.img}
                      alt={p.title}
                      loading="lazy"
                      width={1024}
                      height={768}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                    <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full glass-strong opacity-0 transition-all duration-500 group-hover:opacity-100">
                      <ArrowUpRight className="h-4 w-4 text-[var(--neon-cyan)]" />
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[var(--neon-magenta)]">{p.category}</p>
                    <h3 className="mt-2 font-display text-2xl font-semibold">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{p.desc}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
