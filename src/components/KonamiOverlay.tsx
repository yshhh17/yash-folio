import { useMemo } from "react";
import { motion } from "framer-motion";

const COLORS = ["bg-primary", "bg-azure", "bg-amber"];

/** Confetti and a toast for people who enter the Konami code. */
const KonamiOverlay = () => {
  const confetti = useMemo(
    () => Array.from({ length: 60 }, () => ({ left: Math.random() * 100, delay: Math.random() * 0.6 })),
    [],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-[70] grid place-items-center overflow-hidden">
      {confetti.map((piece, i) => (
        <motion.span
          key={i}
          className={`absolute top-0 h-3 w-3 ${COLORS[i % COLORS.length]}`}
          style={{ left: `${piece.left}%` }}
          initial={{ y: "-10vh", rotate: 0 }}
          animate={{ y: "110vh", rotate: 720 }}
          transition={{ duration: 3, delay: piece.delay, ease: "easeIn" }}
        />
      ))}
      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="rounded-3xl border border-primary bg-card px-8 py-6 text-center shadow-2xl"
      >
        <p className="font-display text-xl font-bold">Konami code activated!</p>
        <p className="mt-2 text-muted">You found the secret. You're a true gamer.</p>
      </motion.div>
    </div>
  );
};

export default KonamiOverlay;
