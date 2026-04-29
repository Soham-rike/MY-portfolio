import { useState, type FormEvent } from "react";
import { Reveal } from "./Reveal";
import { Instagram, Github, Send, Mail } from "lucide-react";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent — I'll get back to you soon ✦");
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <section id="contact" className="relative py-32">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--neon-cyan)]">/ 05 — Contact</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-tight md:text-6xl">
            Let's create something <span className="text-gradient-neon">unreal</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 md:grid-cols-5">
          <Reveal className="md:col-span-2">
            <div className="space-y-6">
              <p className="text-muted-foreground">
                Got a project, an idea, or just want to say hi? Drop a message and I'll reply within 24 hours.
              </p>
              <a href="mailto:hello@sohamm.dev" className="group flex items-center gap-3 text-foreground transition-colors hover:text-[var(--neon-cyan)]">
                <Mail className="h-5 w-5" />
                <span className="font-mono text-sm">hello@sohamm.dev</span>
              </a>
              <div className="flex gap-3 pt-2">
                {[
                  { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                  { icon: Github, href: "https://github.com", label: "GitHub" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="glass flex h-12 w-12 items-center justify-center rounded-xl transition-all hover:-translate-y-1 hover:glow-magenta"
                  >
                    <s.icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="md:col-span-3">
            <form onSubmit={onSubmit} className="glass space-y-5 rounded-2xl p-8">
              {[
                { name: "name", label: "Name", type: "text" },
                { name: "email", label: "Email", type: "email" },
              ].map((f) => (
                <div key={f.name} className="group relative">
                  <input
                    required
                    type={f.type}
                    name={f.name}
                    placeholder=" "
                    className="peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2 pt-5 text-sm text-foreground outline-none transition-all focus:border-[var(--neon-cyan)] focus:bg-white/[0.05] focus:shadow-[0_0_20px_oklch(0.86_0.18_200/0.25)]"
                  />
                  <label className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-xs peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:tracking-[0.2em] peer-focus:text-[var(--neon-cyan)]">
                    {f.label}
                  </label>
                </div>
              ))}
              <div className="group relative">
                <textarea
                  required
                  name="message"
                  rows={5}
                  placeholder=" "
                  className="peer w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2 pt-5 text-sm text-foreground outline-none transition-all focus:border-[var(--neon-magenta)] focus:bg-white/[0.05] focus:shadow-[0_0_20px_oklch(0.7_0.28_330/0.25)]"
                />
                <label className="pointer-events-none absolute left-4 top-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-placeholder-shown:tracking-normal peer-focus:top-2 peer-focus:text-[10px] peer-focus:tracking-[0.2em] peer-focus:text-[var(--neon-magenta)]">
                  Message
                </label>
              </div>
              <button
                disabled={sending}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--neon-cyan)] to-[var(--neon-magenta)] px-7 py-3.5 text-sm font-semibold text-background transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_oklch(0.7_0.28_330/0.5)] disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send Message"}
                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </Reveal>
        </div>

        <Reveal delay={0.3}>
          <footer className="mt-24 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-8 text-xs text-muted-foreground md:flex-row">
            <p>© 2026 Soham Mukherjee. Crafted with motion & care.</p>
            <p className="font-mono">Built with React · Framer Motion</p>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}
