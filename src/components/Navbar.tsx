import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { FileText, Github, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, RESUME_URL, SOCIALS } from "@/data/portfolio";
import { toggleTheme } from "@/lib/theme";

const links = [
  { label: "GitHub", href: SOCIALS.github, Icon: Github },
  { label: "Resume", href: RESUME_URL, Icon: FileText },
];

/** Id of the section currently crossing the middle of the screen. */
const useActiveSection = () => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return active;
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-primary via-azure to-amber"
      />

      <nav className="mx-auto flex max-w-6xl items-center justify-between rounded-full border bg-card/75 py-2 pl-2 pr-3 shadow-xl shadow-black/10 backdrop-blur-xl">
        <a
          href="#hero"
          aria-label="Home"
          className="grid h-10 w-10 place-items-center rounded-full bg-primary font-display text-sm font-extrabold text-primary-foreground transition-transform duration-300 hover:rotate-12"
        >
          YT
        </a>

        <div className="hidden items-center md:flex">
          {NAV_ITEMS.map((item) => {
            const current = active === item.toLowerCase();
            return (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  current ? "text-background" : "text-muted hover:text-foreground"
                }`}
              >
                {current && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item}</span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-1">
          {links.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="rounded-full p-2 text-muted transition-all hover:-translate-y-0.5 hover:text-primary"
            >
              <Icon size={18} />
            </a>
          ))}
          <button
            onClick={(e) => toggleTheme(e.clientX, e.clientY)}
            aria-label="Toggle light or dark theme"
            title="Toggle theme"
            className="rounded-full border p-2 transition-colors hover:border-primary hover:text-primary"
          >
            <Sun size={18} className="hidden dark:block" />
            <Moon size={18} className="dark:hidden" />
          </button>
          <button
            className="rounded-full p-2 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mt-2 flex flex-col rounded-3xl border bg-card/95 p-3 backdrop-blur-xl md:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-display text-lg uppercase hover:bg-primary hover:text-primary-foreground"
              >
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
