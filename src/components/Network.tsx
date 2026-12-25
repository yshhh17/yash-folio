import { useState } from "react";
import { motion } from "framer-motion";
import { Cloud, Laptop, Router, Server, ShieldAlert, Network as Switch, LucideIcon } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

interface Device {
  id: string;
  label: string;
  Icon: LucideIcon;
  x: number; // % of the diagram
  y: number;
  text: string;
}

const DEVICES: Device[] = [
  { id: "internet", label: "Internet", Icon: Cloud, x: 50, y: 11, text: "Where requests come from. Every page you load is a conversation of packets routed hop by hop between networks." },
  { id: "router", label: "Router", Icon: Router, x: 50, y: 36, text: "Moves traffic between networks by IP address. At BSNL I learned how traffic flows through routers in a telecom network." },
  { id: "switch", label: "Switch", Icon: Switch, x: 50, y: 61, text: "Connects the devices inside one network and forwards frames to the right port. It is the heart of the topology." },
  { id: "client", label: "Client", Icon: Laptop, x: 17, y: 85, text: "Gets an IP address on the network and starts connections. My LAN chat and file sharer live at this layer." },
  { id: "server", label: "Server", Icon: Server, x: 50, y: 87, text: "I studied server rack setup and physical components, and configured a server myself under team guidance." },
  { id: "honeypot", label: "Honeypot", Icon: ShieldAlert, x: 83, y: 85, text: "A decoy that looks vulnerable so attacker behaviour can be logged and studied. I'm building one in an isolated Docker lab." },
];

// Paths in the SVG's 100×100 space, matching the device positions
const LINKS = ["M50 11 V36", "M50 36 V61", "M50 61 L17 85", "M50 61 V87", "M50 61 L83 85"];

const Network = () => {
  const [active, setActive] = useState(DEVICES[1]);

  return (
    <section id="network" className="px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Networking" title="Under the" accent="hood" />

        <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <div className="panel h-[26rem] md:h-[32rem]">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                {LINKS.map((d, i) => (
                  <g key={d}>
                    <path d={d} fill="none" className="stroke-border" strokeWidth={2} vectorEffect="non-scaling-stroke" />
                    {/* Dashes flowing along the cable stand in for packets */}
                    <motion.path
                      d={d}
                      fill="none"
                      className={i === 4 ? "stroke-amber" : "stroke-primary"}
                      strokeWidth={3}
                      strokeLinecap="round"
                      vectorEffect="non-scaling-stroke"
                      strokeDasharray="2 22"
                      animate={{ strokeDashoffset: [0, -48] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
                    />
                  </g>
                ))}
              </svg>

              {DEVICES.map((device) => {
                const selected = device.id === active.id;
                return (
                  <button
                    key={device.id}
                    onClick={() => setActive(device)}
                    onMouseEnter={() => setActive(device)}
                    aria-pressed={selected}
                    className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                    style={{ left: `${device.x}%`, top: `${device.y}%` }}
                  >
                    <span
                      className={`grid h-12 w-12 place-items-center rounded-2xl border-2 transition-all duration-300 group-hover:scale-110 md:h-16 md:w-16 ${
                        selected
                          ? "border-primary bg-primary text-primary-foreground shadow-[0_0_40px_hsl(var(--primary)/0.55)]"
                          : "bg-card"
                      }`}
                    >
                      <device.Icon size={24} />
                    </span>
                    <span className="rounded-full bg-card px-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                      {device.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="panel flex h-full min-h-[18rem] flex-col justify-between gap-8 p-6 md:p-10">
              <motion.div key={active.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} aria-live="polite">
                <active.Icon size={34} className="text-primary" />
                <h3 className="mt-5 font-display text-2xl font-bold uppercase">{active.label}</h3>
                <p className="mt-4 leading-relaxed text-muted">{active.text}</p>
              </motion.div>
              <p className="font-mono text-xs text-muted">Hover or tap a device in the diagram.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Network;
