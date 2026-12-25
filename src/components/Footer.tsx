import { NAV_ITEMS } from "@/data/portfolio";

const Footer = () => (
  <footer className="overflow-hidden border-t px-4 pt-12 md:px-6">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
      <p>© {new Date().getFullYear()} Yash Tiwari. All rights reserved.</p>
      <div className="flex flex-wrap justify-center gap-5">
        {NAV_ITEMS.map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="transition-colors hover:text-primary">
            {item}
          </a>
        ))}
      </div>
    </div>

    <p
      aria-hidden
      className="mt-10 select-none whitespace-nowrap text-center font-display text-[9.8vw] font-extrabold uppercase leading-none text-foreground/[0.07]"
    >
      Yash Tiwari
    </p>
  </footer>
);

export default Footer;
