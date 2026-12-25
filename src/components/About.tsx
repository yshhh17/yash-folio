import { ArrowUpRight, GraduationCap } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { platforms, skillGroups, stats } from "@/data/portfolio";
import { spotlight } from "@/lib/spotlight";

const STAT_TONES = ["text-primary", "text-azure", "text-amber", "text-primary"];

const About = () => (
  <section id="about" className="px-4 py-24 md:px-6 md:py-32">
    <div className="mx-auto max-w-6xl">
      <SectionHeading eyebrow="Get to know me" title="About" accent="me" />

      <div className="grid gap-4 lg:grid-cols-6">
        <Reveal className="lg:col-span-4">
          <div onMouseMove={spotlight} className="panel flex h-full flex-col justify-between gap-10 p-6 md:p-10">
            <p className="text-xl font-medium leading-snug md:text-3xl">
              I'm a Computer Science undergraduate and full-stack developer building{" "}
              <span className="serif text-primary">scalable web apps</span> and{" "}
              <span className="serif text-azure">backend systems</span>, with practical exposure to{" "}
              <span className="serif text-amber">networking and infrastructure</span>.
            </p>
            <div className="flex items-center gap-4 border-t pt-6">
              <GraduationCap size={30} className="shrink-0 text-primary" />
              <div>
                <p className="font-semibold">Rajasthan Technical University, Kota</p>
                <p className="text-sm text-muted">B.Tech in Computer Science & Engineering · Aug 2023 – May 2027</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-2">
          <div className="grid h-full grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                onMouseMove={spotlight}
                className="panel flex min-h-[9rem] flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-1.5"
              >
                <span className={`font-display text-2xl font-extrabold ${STAT_TONES[i]}`}>{s.value}</span>
                <span className="text-sm font-medium leading-tight text-muted">{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>

        {platforms.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="lg:col-span-2">
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              onMouseMove={spotlight}
              className="panel group flex h-full items-center justify-between gap-4 p-6"
            >
              <div>
                <p className="flex items-center gap-1 font-semibold">
                  {p.name}
                  <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </p>
                <p className="font-mono text-xs text-muted">@{p.handle}</p>
              </div>
              <div className="text-right">
                <p className="font-display text-lg font-bold text-primary">{p.stat}</p>
                <p className="text-xs text-muted">{p.note}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Skills */}
      <div className="mt-20 border-t">
        {skillGroups.map((group) => (
          <Reveal key={group.category}>
            <div className="group grid gap-4 border-b py-7 md:grid-cols-[1fr_1.8fr] md:items-center">
              <h3 className="font-display text-base font-bold uppercase transition-all duration-300 group-hover:translate-x-3 group-hover:text-primary md:text-lg">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border bg-card px-4 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
