import Reveal from "./Reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent: string;
}

const SectionHeading = ({ eyebrow, title, accent }: SectionHeadingProps) => (
  <Reveal className="mb-12 md:mb-16">
    <p className="eyebrow mb-4">// {eyebrow}</p>
    <h2 className="font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
      {title} <span className="serif text-aurora pr-2 text-[1.2em]">{accent}</span>
    </h2>
  </Reveal>
);

export default SectionHeading;
