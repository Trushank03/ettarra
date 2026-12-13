import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useAmbient } from "../lib/context";
import { EASE } from "./ui";
import { IMG } from "../images";

/* ------------------------------------------------------------------ */
/* Monsoon rain — drawn on a fixed canvas; thickens when sound is on. */
export function RainCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { soundOn } = useAmbient();
  const target = useRef(0.45);
  target.current = soundOn ? 1.35 : 0.45;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let w = 0;
    let h = 0;
    let dpr = 1;
    type Drop = { x: number; y: number; l: number; v: number; a: number };
    let drops: Drop[] = [];
    let ripples: { x: number; y: number; r: number; a: number }[] = [];
    let level = 0.45;
    let raf = 0;
    let last = performance.now();

    const make = (): Drop => ({
      x: Math.random() * (w + 200) - 100,
      y: Math.random() * -h,
      l: 14 + Math.random() * 26,
      v: 14 + Math.random() * 14,
      a: 0.1 + Math.random() * 0.2,
    });
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.min(260, Math.round(w / 4)) }, () => {
        const d = make();
        d.y = Math.random() * h;
        return d;
      });
    };
    resize();
    window.addEventListener("resize", resize);

    const frame = (now: number) => {
      const dt = Math.min(2, (now - last) / 16.67);
      last = now;
      level += (target.current - level) * 0.02;
      ctx.clearRect(0, 0, w, h);
      const active = Math.floor(drops.length * Math.min(1, level / 1.35));
      ctx.lineCap = "round";
      for (let i = 0; i < active; i++) {
        const d = drops[i];
        ctx.strokeStyle = `rgba(15,90,44,${d.a * (0.55 + level * 0.35)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - d.l * 0.22, d.y + d.l);
        ctx.stroke();
        d.y += d.v * dt;
        d.x -= d.v * 0.22 * dt;
        if (d.y > h) {
          if (Math.random() < 0.05 && ripples.length < 14) ripples.push({ x: d.x, y: h - 2 - Math.random() * 8, r: 1, a: 0.25 });
          Object.assign(d, make(), { y: -20 });
        }
      }
      ripples = ripples.filter((p) => p.a > 0.01);
      for (const p of ripples) {
        ctx.strokeStyle = `rgba(15,90,44,${p.a})`;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.r * 2.4, p.r * 0.7, 0, 0, Math.PI * 2);
        ctx.stroke();
        p.r += 0.55 * dt;
        p.a *= 0.94;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const vis = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    document.addEventListener("visibilitychange", vis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[40] h-full w-full" />;
}

/* ------------------------------------------------------------------ */
export function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 260, damping: 26, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 260, damping: 26, mass: 0.5 });
  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const t = (e.target as HTMLElement | null)?.closest?.("a,button,[data-cursor],input,select,textarea,label") as HTMLElement | null;
      setHover(!!t);
      setLabel(t?.dataset.cursor ?? "");
    };
    window.addEventListener("mousemove", move);
    document.documentElement.classList.add("has-cursor");
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        aria-hidden
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[150] flex items-center justify-center rounded-full"
        style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: label ? 92 : hover ? 56 : 14,
          height: label ? 92 : hover ? 56 : 14,
          backgroundColor: label ? "rgba(15,90,44,0.92)" : hover ? "rgba(201,154,59,0.28)" : "rgba(15,90,44,1)",
        }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-butter">{label}</span>
      </motion.div>
    </>
  );
}

/* ------------------------------------------------------------------ */
export function Preloader() {
  const { entered, enter } = useAmbient();

  /* glide into the site on our own — no choice needed up front */
  useEffect(() => {
    if (entered) return;
    const t = window.setTimeout(enter, 2600);
    return () => window.clearTimeout(t);
  }, [entered, enter]);

  return (
    <AnimatePresence>
      {!entered && (
        <motion.div
          key="pre"
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center overflow-hidden bg-leaf px-6 text-center text-butter"
          exit={{ y: "-105%" }}
          transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* arch window */}
          <motion.div
            className="relative mb-10 flex h-56 w-40 items-end justify-center overflow-hidden rounded-t-full border border-gold/50 md:h-72 md:w-52"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-leaf-bright/40 to-leaf-deep/70" />
            {[0, 1.3, 2.6].map((d) => (
              <span key={d} className="steam absolute bottom-16 left-1/2 block h-20 w-5 -translate-x-1/2 rounded-full bg-butter/70" style={{ animationDelay: `${d}s` }} />
            ))}
            <svg viewBox="0 0 120 90" className="relative mb-6 w-24 text-butter md:w-32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M22 30h62l-6 40a12 12 0 0 1-12 10H40a12 12 0 0 1-12-10L22 30Z" fill="currentColor" fillOpacity=".12" />
              <path d="M84 40h8a10 10 0 0 1 0 22h-10" />
              <path d="M12 86h96" />
            </svg>
          </motion.div>

          <motion.img
            src={IMG.previewLogo}
            alt="Ettarra Coffee House"
            className="h-auto w-[70vw] max-w-[803px] object-contain"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.2, ease: EASE }}
          />
          <motion.p
            className="eyebrow mt-4 text-gold-soft"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 1 }}
          >
            Juhu · Mumbai
          </motion.p>

          <motion.div
            className="mt-12 h-px w-40 overflow-hidden rounded-full bg-butter/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
          >
            <motion.div
              className="h-full bg-gold-soft"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.5, duration: 1.1, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
export function SoundToggle() {
  const { soundOn, toggleSound, entered } = useAmbient();
  return (
    <AnimatePresence>
      {entered && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: EASE }}
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? "Mute monsoon sound" : "Play monsoon sound"}
          className="fixed bottom-5 left-5 z-[60] flex items-center gap-3 rounded-full border border-leaf/20 bg-paper/85 py-2.5 pl-4 pr-5 text-xs font-medium tracking-[0.18em] text-leaf uppercase shadow-[0_10px_40px_-12px_rgba(15,90,44,0.35)] backdrop-blur-md transition hover:bg-paper"
        >
          <span className="flex h-4 items-end gap-[3px]" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full bg-leaf"
                animate={{ height: soundOn ? ["30%", "100%", "45%", "85%", "30%"] : "25%" }}
                transition={soundOn ? { duration: 1.6 + i * 0.25, repeat: Infinity, ease: "easeInOut" } : { duration: 0.4 }}
                style={{ height: "25%" }}
              />
            ))}
          </span>
          {soundOn ? "Monsoon on" : "Monsoon off"}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
