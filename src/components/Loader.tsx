import { useEffect, useState } from "react";
import { animate, motion } from "framer-motion";
import { EASE } from "@/lib/motion";

const STEPS = ["resolving yshhh.me", "SYN → SYN-ACK → ACK", "GET /portfolio", "200 OK — welcome"];
const SECONDS = 1.9;

/** Boot screen shown on page load: a fake handshake with a progress counter. Click to skip. */
const Loader = ({ onDone }: { onDone: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: SECONDS,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: onDone,
    });
    return () => controls.stop();
  }, [onDone]);

  const step = Math.min(STEPS.length - 1, Math.floor((progress / 100) * STEPS.length));

  return (
    <motion.div
      role="status"
      aria-label="Loading"
      onClick={onDone}
      exit={{ y: "-100%", borderBottomLeftRadius: "50% 18%", borderBottomRightRadius: "50% 18%" }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-card p-6 md:p-12"
    >
      <p className="eyebrow">Yash Tiwari · portfolio</p>

      <div className="mx-auto w-full max-w-md">
        {/* A packet travelling between two hosts */}
        <div className="relative mb-8 flex items-center justify-between">
          <div className="absolute inset-x-3 h-px bg-border" />
          <div className="absolute left-3 h-px bg-primary" style={{ width: `calc((100% - 1.5rem) * ${progress / 100})` }} />
          <span className="relative h-6 w-6 rounded-full border-4 border-card bg-primary" />
          <span
            className="absolute h-3 w-3 -translate-x-1/2 rotate-45 bg-amber shadow-[0_0_20px_hsl(var(--amber))]"
            style={{ left: `calc(0.75rem + (100% - 1.5rem) * ${progress / 100})` }}
          />
          <span className={`relative h-6 w-6 rounded-full border-4 border-card ${progress === 100 ? "bg-primary" : "bg-muted"}`} />
        </div>

        <div className="h-6 overflow-hidden text-center font-mono text-sm text-muted">
          <motion.p key={step} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ ease: EASE }}>
            {STEPS[step]}
          </motion.p>
        </div>
      </div>

      <p className="self-end font-display text-6xl font-extrabold tabular-nums md:text-8xl">
        {progress}
        <span className="text-primary">%</span>
      </p>
    </motion.div>
  );
};

export default Loader;
