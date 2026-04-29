import { useEffect, useState } from "react";

export function TypingText({ phrases, speed = 70, pause = 1500 }: { phrases: string[]; speed?: number; pause?: number }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === current) {
      t = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      t = setTimeout(() => {
        setText((tx) => deleting ? tx.slice(0, -1) : current.slice(0, tx.length + 1));
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(t);
  }, [text, deleting, index, phrases, speed, pause]);

  return (
    <span className="font-mono">
      <span className="text-gradient-neon">{text}</span>
      <span className="ml-1 inline-block h-[1em] w-[2px] translate-y-1 bg-[var(--neon-cyan)]" style={{ animation: "blink 1s steps(1) infinite" }} />
    </span>
  );
}
