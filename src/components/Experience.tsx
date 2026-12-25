import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";

const Experience = () => {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="experience" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Work experience" title="Where I've" accent="worked" />

        <div ref={list} className="relative space-y-6 pl-8 md:pl-12">
          {/* Timeline that fills as you scroll */}
          <div className="absolute bottom-0 left-2 top-0 w-px bg-border" />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-0 left-2 top-0 w-px origin-top bg-gradient-to-b from-primary via-azure to-amber"
          />

          {experiences.map((exp) => (
            <Reveal key={exp.company} className="relative">
              <span className="absolute -left-8 top-10 h-[17px] w-[17px] rounded-full border-4 border-background bg-primary md:-left-12" />
              <article onMouseMove={spotlight} className="panel grid gap-6 p-6 md:grid-cols-[1fr_1.7fr] md:gap-12 md:p-10">
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest text-primary">{exp.period}</p>
                  <h3 className="mt-4 font-display text-xl font-bold md:text-2xl">{exp.company}</h3>
                  <p className="serif mt-2 text-2xl text-muted">{exp.role}</p>
                </div>
                <div>
                  <ul className="space-y-3">
                    {exp.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-relaxed text-muted">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-primary" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
