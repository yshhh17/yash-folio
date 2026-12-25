import { ArrowUpRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { labProjects, projects } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";

const Projects = () => (
  <section id="projects" className="px-4 py-24 md:px-6 md:py-32">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Projects" title="Selected" accent="work" />

      <div className="space-y-10">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} total={projects.length} />
        ))}
      </div>

      <Reveal className="mb-8 mt-24">
        <h3 className="font-display text-xl font-bold uppercase md:text-3xl">
          Systems &amp; network <span className="serif text-aurora pr-1 text-[1.2em]">lab</span>
        </h3>
      </Reveal>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {labProjects.map((p, i) => {
          const Tag = p.code ? "a" : "div";
          return (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <Tag
                {...(p.code && { href: p.code, target: "_blank", rel: "noopener noreferrer" })}
                onMouseMove={spotlight}
                className="panel group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-lg font-bold">{p.title}</h4>
                  {p.code ? (
                    <ArrowUpRight
                      size={20}
                      className="shrink-0 text-muted transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                    />
                  ) : (
                    <span className="shrink-0 rounded-full bg-amber/15 px-2.5 py-1 font-mono text-[10px] uppercase text-amber">
                      {p.status}
                    </span>
                  )}
                </div>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                <p className="mt-auto font-mono text-xs text-primary">{p.stack.join(" · ")}</p>
              </Tag>
            </Reveal>
          );
        })}
      </div>
    </div>
  </section>
);

export default Projects;
