import { ArrowUpRight, Github, Linkedin, Twitter } from "lucide-react";
import MagneticButton from "./MagneticButton";
import Reveal from "./Reveal";
import { EMAIL_LINK, SOCIALS } from "@/data/portfolio";

const socialLinks = [
  { name: "GitHub", Icon: Github, url: SOCIALS.github },
  { name: "LinkedIn", Icon: Linkedin, url: SOCIALS.linkedin },
  { name: "Twitter", Icon: Twitter, url: SOCIALS.twitter },
];

const Contact = () => (
  <section id="contact" className="px-4 py-24 md:px-6 md:py-32">
    <Reveal className="mx-auto max-w-6xl">
      <div className="panel grid items-center gap-12 p-6 md:p-14 lg:grid-cols-[1.4fr_1fr]">
        <div className="relative">
          <p className="eyebrow">// Get in touch</p>
          <h2 className="mt-6 font-display text-3xl font-extrabold uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl">
            Let's build
            <br />
            <span className="serif text-aurora pr-2 text-[1.2em]">something great</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <MagneticButton
              href={EMAIL_LINK}
              strength={0.25}
              className="flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground transition-shadow hover:shadow-[0_0_45px_hsl(var(--primary)/0.5)]"
            >
              Send email <ArrowUpRight size={18} />
            </MagneticButton>
            {socialLinks.map(({ name, Icon, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
                className="rounded-full border p-4 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        {/* Portrait with a slowly rotating gradient ring */}
        <div className="group relative mx-auto aspect-square w-full max-w-[20rem]">
          <div
            aria-hidden
            className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full bg-[conic-gradient(hsl(var(--primary)),hsl(var(--azure)),hsl(var(--amber)),hsl(var(--primary)))]"
          />
          <div className="absolute inset-1.5 overflow-hidden rounded-full border-[6px] border-card">
            <img
              src="/portrait.jpg"
              alt="Portrait of Yash Tiwari"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Contact;
