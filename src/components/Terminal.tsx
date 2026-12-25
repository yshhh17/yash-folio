import { FormEvent, useEffect, useRef, useState } from "react";
import { EMAIL, experiences, labProjects, projects, RESUME_URL, skillGroups } from "@/data/portfolio";
import { toggleTheme } from "@/lib/theme";

const COMMANDS = ["whoami", "skills", "experience", "projects", "ping yash", "theme", "resume", "help"];

const run = (command: string): string[] => {
  switch (command) {
    case "help":
      return [`commands: ${[...COMMANDS, "contact", "clear"].join(", ")}`];
    case "whoami":
      return ["Yash Tiwari — CS undergrad, full-stack dev,", "backend and networking enthusiast. Kota, IN."];
    case "skills":
      return skillGroups.map((g) => `${g.category}: ${g.items.slice(0, 5).join(", ")}`);
    case "experience":
      return experiences.map((e) => `${e.period}  ${e.company}`);
    case "projects":
      return [...projects, ...labProjects].map((p) => `• ${p.title}`);
    case "ping yash":
    case "ping":
      return [
        "PING yash (open-to-work): 56 data bytes",
        "64 bytes from yash: icmp_seq=1 ttl=64 time=0.42 ms",
        "64 bytes from yash: icmp_seq=2 ttl=64 time=0.39 ms",
        "2 packets transmitted, 2 received, 0% loss ✔",
      ];
    case "contact":
      return [`email: ${EMAIL}`];
    case "theme":
      toggleTheme();
      return ["theme switched"];
    case "resume":
      window.open(RESUME_URL, "_blank", "noopener");
      return ["opening resume…"];
    case "sudo hire yash":
      return ["[sudo] permission granted. Excellent choice."];
    default:
      return [`command not found: ${command}. Try "help".`];
  }
};

interface Entry {
  command: string;
  output: string[];
}

/** Small interactive shell that answers questions about the portfolio. */
const Terminal = () => {
  const [history, setHistory] = useState<Entry[]>([{ command: "whoami", output: run("whoami") }]);
  const [value, setValue] = useState("");
  const screen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight, behavior: "smooth" });
  }, [history]);

  const execute = (raw: string) => {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    setValue("");
    if (command === "clear") return setHistory([]);
    const output = run(command);
    setHistory((h) => [...h.slice(-20), { command, output }]);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    execute(value);
  };

  return (
    <div className="overflow-hidden rounded-3xl border bg-card/85 font-mono text-[13px] shadow-[0_40px_90px_-40px_hsl(var(--primary)/0.45)] backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-muted">guest@yshhh: ~</span>
      </div>

      <div ref={screen} data-lenis-prevent className="h-64 overflow-y-auto px-4 py-3 leading-relaxed" aria-live="polite">
        {history.map((entry, i) => (
          <div key={i} className="mb-3">
            <p>
              <span className="text-primary">❯</span> {entry.command}
            </p>
            {entry.output.map((line, j) => (
              <p key={j} className="break-words text-muted">
                {line}
              </p>
            ))}
          </div>
        ))}
        <form onSubmit={submit} className="flex items-center gap-2">
          <span className="text-primary">❯</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            aria-label="Terminal command"
            placeholder="type a command…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted/60 sm:text-[13px]"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 border-t px-4 py-3">
        {COMMANDS.slice(0, 6).map((c) => (
          <button
            key={c}
            onClick={() => execute(c)}
            className="rounded-full border px-3 py-1 text-xs text-muted transition-colors hover:border-primary hover:text-primary"
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Terminal;
