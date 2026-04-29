import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-background"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              className="h-20 w-20 rounded-full border-2 border-transparent"
              style={{
                borderTopColor: "var(--neon-cyan)",
                borderRightColor: "var(--neon-magenta)",
                boxShadow: "var(--shadow-neon-cyan)",
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center font-mono text-xs tracking-widest text-gradient-neon">
              SM
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
