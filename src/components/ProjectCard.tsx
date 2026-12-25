import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "./Reveal";
import type { projects } from "@/data/portfolio";

const TONES = ["from-azure to-primary", "from-primary to-amber", "from-amber to-azure"];

interface ProjectCardProps {
  project: (typeof projects)[number];
  index: number;
  total: number;
}

const ProjectCard = ({ project, index, total }: ProjectCardProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.15", "end start"] });
  // Earlier cards shrink slightly as the next one slides over them
  const scale = useTransform(scrollYProgress, [0, 1], [1, index === total - 1 ? 1 : 0.9]);

  return (
    <div
      ref={ref}
      className="[@media(min-width:1024px)_and_(min-height:700px)]:sticky"
      style={{ top: `${6 + index * 1.5}rem` }}
    >
      <Reveal>
        <motion.article
          style={{ scale }}
          className="group grid origin-top overflow-hidden rounded-[2rem] border bg-card shadow-[0_-18px_50px_-25px_rgb(0_0_0/0.5)] lg:min-h-[30rem] lg:grid-cols-[1fr_1.25fr]"
        >
          <div className="flex flex-col p-6 md:p-10">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              0{index + 1} · {project.tag}
            </p>
            <h3 className="mt-5 font-display text-2xl font-bold leading-tight md:text-3xl">{project.title}</h3>
            <p className="mt-4 leading-relaxed text-muted">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-8">
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-bold text-background transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Live demo <ArrowUpRight size={16} />
              </a>
              <a
                href={project.code}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
              >
                <Github size={16} /> Code
              </a>
            </div>
          </div>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title}`}
            className={`order-first flex items-center overflow-hidden bg-gradient-to-br p-5 md:p-8 lg:order-last ${TONES[index % TONES.length]}`}
          >
            {/* Browser frame: the screenshot keeps its own 16:10 shape, so nothing is cut off */}
            <div className="w-full overflow-hidden rounded-xl bg-card shadow-2xl transition-transform duration-700 ease-out group-hover:-rotate-1 group-hover:scale-[1.04]">
              <div className="flex items-center gap-1.5 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-3 truncate font-mono text-[10px] text-muted">{new URL(project.live).host}</span>
              </div>
              <img
                src={project.image}
                alt={`${project.title} home page`}
                width={1440}
                height={900}
                loading="lazy"
                className="aspect-[16/10] h-auto w-full"
              />
            </div>
          </a>
        </motion.article>
      </Reveal>
    </div>
  );
};

export default ProjectCard;
