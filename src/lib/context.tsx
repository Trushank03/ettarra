import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import Lenis from "lenis";
import { MonsoonEngine } from "./audio";
import { PAGES } from "./data";
import { IMG } from "../images";

/* ---------- smooth scroll singleton ---------- */
let lenisInstance: Lenis | null = null;
export const getLenis = () => lenisInstance;

/* ---------- ambient (sound + entry) ---------- */
type Ambient = {
  entered: boolean;
  soundOn: boolean;
  enter: () => void;
  toggleSound: () => void;
};
const AmbientCtx = createContext<Ambient>(null as unknown as Ambient);
export const useAmbient = () => useContext(AmbientCtx);

/* ---------- page transition ---------- */
type Nav = { go: (to: string) => void };
const NavCtx = createContext<Nav>(null as unknown as Nav);
export const usePageNav = () => useContext(NavCtx);

export function Providers({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const engine = useRef<MonsoonEngine | null>(null);
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [phase, setPhase] = useState<"idle" | "cover" | "reveal">("idle");
  const [label, setLabel] = useState("");
  const busy = useRef(false);

  if (!engine.current && typeof window !== "undefined") engine.current = new MonsoonEngine();

  /* smooth scrolling */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.3,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisInstance = lenis;
    lenis.stop();
    let id = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(raf);
    };
    id = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
      lenisInstance = null;
    };
  }, []);

  useEffect(() => {
    if (entered) lenisInstance?.start();
  }, [entered]);

  /* always land at top on route change */
  useEffect(() => {
    window.scrollTo(0, 0);
    lenisInstance?.scrollTo(0, { immediate: true, force: true });
  }, [location.pathname]);

  useEffect(() => () => engine.current?.stop(), []);

  const enter = useCallback(() => {
    setEntered(true);
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((on) => {
      if (on) engine.current?.stop();
      else engine.current?.start();
      return !on;
    });
  }, []);

  const go = useCallback(
    (to: string) => {
      if (busy.current || to === location.pathname) return;
      busy.current = true;
      setLabel(PAGES.find((p) => p.to === to)?.label ?? "");
      setPhase("cover");
      window.setTimeout(() => {
        navigate(to);
        setPhase("reveal");
        window.setTimeout(() => {
          setPhase("idle");
          busy.current = false;
        }, 950);
      }, 850);
    },
    [navigate, location.pathname]
  );

  const ambient = useMemo(() => ({ entered, soundOn, enter, toggleSound }), [entered, soundOn, enter, toggleSound]);
  const nav = useMemo(() => ({ go }), [go]);

  return (
    <AmbientCtx.Provider value={ambient}>
      <NavCtx.Provider value={nav}>
        {children}
        <Curtain phase={phase} label={label} />
      </NavCtx.Provider>
    </AmbientCtx.Provider>
  );
}

function Curtain({ phase, label }: { phase: "idle" | "cover" | "reveal"; label: string }) {
  const y = phase === "cover" ? "0%" : phase === "reveal" ? "-105%" : "130%";
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-leaf"
      initial={false}
      animate={{ y }}
      transition={phase === "idle" ? { duration: 0 } : { duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
    >
      {/* arched cap — echoes the café's doorway */}
      <div
        className="absolute left-0 right-0 bg-leaf"
        style={{ bottom: "calc(100% - 1px)", height: "26vh", borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }}
      />
      <div className="text-center">
        <img src={IMG.logo} alt="Ettarra Coffee House" className="mx-auto h-auto w-full max-w-[220px] object-contain" />
      </div>
    </motion.div>
  );
}
