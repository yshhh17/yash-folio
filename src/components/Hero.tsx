import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";
import MagneticButton from "./MagneticButton";
import NetworkCanvas from "./NetworkCanvas";
import Terminal from "./Terminal";
import { RESUME_URL, ROLES } from "@/data/portfolio";
import { EASE } from "@/lib/motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ01<>/{}#$%";

/** Cycles through the roles, "decrypting" each one character by character. */
const ScrambleRole = () => {
  const [text, setText] = useState(ROLES[0]);

  useEffect(() => {
    let index = 0;
    let tick: ReturnType<typeof setInterval>;
    const cycle = setInterval(() => {
      index = (index + 1) % ROLES.length;
      const next = ROLES[index];
      let solved = 0;
      clearInterval(tick);
      tick = setInterval(() => {
        solved += 0.8;
        setText(
          [...next]
            .map((c, i) => (c === " " || i < solved ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
            .join(""),
        );
        if (solved >= next.length) clearInterval(tick);
      }, 32);
    }, 3200);
    return () => {
      clearInterval(cycle);
      clearInterval(tick);
    };
  }, []);

  return <span className="text-primary">{text}</span>;
};

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const letters: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.05 } } };
const letter: Variants = {
  hidden: { y: "110%", rotate: 12 },
  show: { y: 0, rotate: 0, transition: { duration: 0.9, ease: EASE } },
};

const Word = ({ text, className = "" }: { text: string; className?: string }) => (
  <motion.span variants={letters} className="block overflow-hidden pb-[0.06em]">
    {[...text].map((c, i) => (
      <motion.span key={i} variants={letter} className={`inline-block ${className}`}>
        {c}
      </motion.span>
    ))}
  </motion.span>
);

const Hero = ({ ready }: { ready: boolean }) => (
  <section id="hero" className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 md:px-6">
    <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_50%_at_15%_20%,hsl(var(--azure)/0.18),transparent),radial-gradient(50%_50%_at_85%_75%,hsl(var(--primary)/0.14),transparent)]" />
    <NetworkCanvas />
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />

    <motion.div
      variants={container}
      initial="hidden"
      animate={ready ? "show" : "hidden"}
      className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.25fr_1fr]"
    >
      <div>
        <motion.p variants={item} className="chip mb-6 inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          Open to work · Class of 2027
        </motion.p>

        <h1
          aria-label="Yash Tiwari"
          className="font-display text-[clamp(3rem,18vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-tighter lg:text-[6.5rem] xl:text-[7.5rem]"
        >
          <Word text="Yash" />
          <Word text="Tiwari" className="text-primary" />
        </h1>

        <motion.h2 variants={item} className="mt-6 min-h-[2rem] font-mono text-lg font-medium sm:text-2xl">
          &gt; <ScrambleRole />
        </motion.h2>

        <motion.p variants={item} className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
          I build scalable web applications and backend systems, and I care about what happens underneath them: the
          networks, servers and infrastructure.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <MagneticButton
            href="#projects"
            strength={0.25}
            className="flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-bold text-primary-foreground transition-shadow hover:shadow-[0_0_45px_hsl(var(--primary)/0.5)]"
          >
            View Projects <ArrowUpRight size={18} />
          </MagneticButton>
          <MagneticButton
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            strength={0.25}
            className="flex items-center gap-2 rounded-full border bg-card/70 px-7 py-4 font-semibold backdrop-blur transition-colors hover:border-primary"
          >
            <Download size={18} /> Resume
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div variants={item}>
        <Terminal />
      </motion.div>
    </motion.div>
  </section>
);

export default Hero;
