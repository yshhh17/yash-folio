import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const LINK = 150;

/** Animated mesh network with packets hopping between nodes; reacts to the pointer. */
const NetworkCanvas = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999 };
    let nodes: Node[] = [];
    let packets: { from: Node; to: Node; t: number }[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;
    let colors = { primary: "", amber: "" };

    const readColors = () => {
      const style = getComputedStyle(document.documentElement);
      colors = { primary: style.getPropertyValue("--primary"), amber: style.getPropertyValue("--amber") };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(80, Math.round((width * height) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
      }));
      packets = [];
      draw(0);
    };

    const line = (ax: number, ay: number, bx: number, by: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
      ctx.stroke();
    };

    const dot = (x: number, y: number, r: number, color: string) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    // `dt` is in 60fps frames so speed does not depend on the display refresh rate
    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      const links: [Node, Node][] = [];

      for (const n of nodes) {
        n.x += n.vx * dt;
        n.y += n.vy * dt;
        if (n.x < 0 || n.x > width) n.vx = Math.sign(width / 2 - n.x) * Math.abs(n.vx);
        if (n.y < 0 || n.y > height) n.vy = Math.sign(height / 2 - n.y) * Math.abs(n.vy);
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < LINK) {
            links.push([a, b]);
            line(a.x, a.y, b.x, b.y, `hsl(${colors.primary} / ${(1 - d / LINK) * 0.28})`);
          }
        }
        const p = Math.hypot(a.x - pointer.x, a.y - pointer.y);
        if (p < LINK * 1.3) line(a.x, a.y, pointer.x, pointer.y, `hsl(${colors.amber} / ${(1 - p / (LINK * 1.3)) * 0.7})`);
        dot(a.x, a.y, 2, `hsl(${colors.primary} / 0.7)`);
      }

      if (links.length && packets.length < 9 && Math.random() < 0.05 * dt) {
        const [from, to] = links[Math.floor(Math.random() * links.length)];
        packets.push({ from, to, t: 0 });
      }
      packets = packets.filter((p) => (p.t += 0.018 * dt) < 1);
      for (const { from, to, t } of packets) {
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        dot(x, y, 7, `hsl(${colors.amber} / 0.18)`);
        dot(x, y, 2.5, `hsl(${colors.amber})`);
      }
    };

    const loop = (now: number) => {
      draw(last ? Math.min((now - last) / 16.67, 3) : 1);
      last = now;
      frame = requestAnimationFrame(loop);
    };

    const move = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };

    // Only animate while the canvas is on screen
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    const theme = new MutationObserver(() => {
      readColors();
      draw(0);
    });

    readColors();
    resize();
    visibility.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      theme.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />;
};

export default NetworkCanvas;
