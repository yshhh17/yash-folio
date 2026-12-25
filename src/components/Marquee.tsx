import { skillGroups } from "@/data/portfolio";

const items = skillGroups.flatMap((g) => g.items);

/** Tilted, endlessly scrolling tech ribbon. */
const Marquee = () => (
  <div aria-hidden className="relative z-10 overflow-hidden py-8">
    <div className="-mx-4 -rotate-2 bg-primary py-4 text-primary-foreground">
      <div className="flex w-max animate-marquee [animation-duration:60s]">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item} className="flex items-center whitespace-nowrap font-display text-base font-bold uppercase">
                <span className="px-6">{item}</span>✦
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Marquee;
