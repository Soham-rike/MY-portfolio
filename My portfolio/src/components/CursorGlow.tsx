import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const glow = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) {
      setEnabled(false);
      return;
    }
    let rx = 0,
      ry = 0,
      tx = 0,
      ty = 0;
    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate(${tx}px, ${ty}px)`;
      if (glow.current) glow.current.style.transform = `translate(${tx}px, ${ty}px)`;
    };
    const tick = () => {
      rx += (tx - rx) * 0.12;
      ry += (ty - ry) * 0.12;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(tick);
    };
    let raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", onMove);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <>
      {/* Big soft glow halo — visible on both light and dark backgrounds */}
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-40 -mt-40 h-80 w-80 rounded-full"
        style={{
          background:
            "radial-gradient(circle, oklch(0.86 0.18 200 / 0.35) 0%, oklch(0.7 0.28 330 / 0.18) 35%, transparent 70%)",
          filter: "blur(20px)",
          mixBlendMode: "screen",
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[101] -ml-6 -mt-6 h-12 w-12 rounded-full border-2"
        style={{
          borderColor: "var(--neon-cyan)",
          boxShadow:
            "0 0 16px var(--neon-cyan), inset 0 0 12px oklch(0.86 0.18 200 / 0.4)",
        }}
      />
      {/* Center dot */}
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[102] -ml-1.5 -mt-1.5 h-3 w-3 rounded-full"
        style={{
          background: "var(--neon-magenta)",
          boxShadow:
            "0 0 12px var(--neon-magenta), 0 0 24px var(--neon-magenta)",
        }}
      />
    </>
  );
}
