import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import About from "@/components/About";
import Contact from "@/components/Contact";
import CursorFollower from "@/components/CursorFollower";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import KonamiOverlay from "@/components/KonamiOverlay";
import Loader from "@/components/Loader";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Network from "@/components/Network";
import Projects from "@/components/Projects";
import { useKonamiCode } from "@/hooks/useKonamiCode";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const App = () => {
  const konami = useKonamiCode();
  const [loading, setLoading] = useState(() => !reducedMotion());
  const finishLoading = useCallback(() => setLoading(false), []);

  // Smooth, inertial scrolling (including for #anchor links)
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>{loading && <Loader onDone={finishLoading} />}</AnimatePresence>
      <CursorFollower />
      {konami && <KonamiOverlay />}
      {/* overflow-x-clip (not hidden) keeps the sticky project cards working */}
      <div className="min-h-screen overflow-x-clip">
        <Navbar />
        <main>
          <Hero ready={!loading} />
          <Marquee />
          <Experience />
          <Projects />
          <Network />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
