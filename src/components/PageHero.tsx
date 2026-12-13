import type { ReactNode } from "react";
import { motion } from "motion/react";
import { useAmbient } from "../lib/context";
import { EASE } from "./ui";

/** Shared hero for inner pages: light shafts, big italic title, kicker. */
export function PageHero({
  kicker,
  hindi,
  title,
  lead,
  children,
}: {
  kicker: string;
  hindi: string;
  title: string;
  lead: string;
  children?: ReactNode;
}) {
  const { entered } = useAmbient();
  const words = title.split(" ");
  return (
    <section className="grain relative overflow-hidden bg-butter px-6 pb-20 pt-40 md:px-12 md:pb-28 md:pt-52">
      <LightShafts />
      <div className="relative z-10 mx-auto max-w-[1500px]">
        <motion.p
          className="eyebrow flex items-center gap-3 text-leaf"
          initial={{ opacity: 0, y: 12 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.6, ease: EASE }}
        >
          <span className="inline-block h-px w-8 bg-current opacity-60" />
          {kicker}
          <span className="font-deva text-lg normal-case tracking-normal text-gold">{hindi}</span>
        </motion.p>
        <h1 className="font-display mt-6 text-[clamp(3.6rem,12vw,11rem)] italic leading-[0.9] tracking-tight text-leaf">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-[0.18em] -mb-[0.18em] align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "115%", rotate: 5 }}
                animate={entered ? { y: "0%", rotate: 0 } : {}}
                transition={{ duration: 1.3, delay: 0.7 + i * 0.12, ease: EASE }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.p
          className="mt-8 max-w-xl text-lg leading-relaxed text-ink/70 md:text-xl"
          initial={{ opacity: 0, y: 24 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.1, delay: 1.2, ease: EASE }}
        >
          {lead}
        </motion.p>
        {children && (
          <motion.div
            className="mt-10"
            initial={{ opacity: 0, y: 24 }}
            animate={entered ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 1.4, ease: EASE }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}

/** Soft diagonal window-light, like sun through a rainy glass. */
export function LightShafts({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="drift absolute -left-[10%] top-[8%] h-[40vmax] w-[40vmax] rounded-full bg-gold-soft/50 blur-[110px]" />
      <div className="drift absolute -right-[8%] bottom-[-10%] h-[34vmax] w-[34vmax] rounded-full bg-blush/60 blur-[120px]" style={{ animationDelay: "-6s" }} />
      <div className="drift absolute left-[35%] top-[-20%] h-[30vmax] w-[30vmax] rounded-full bg-white/70 blur-[120px]" style={{ animationDelay: "-3s" }} />
      {[8, 26, 44, 62].map((l, i) => (
        <div
          key={l}
          className="absolute -top-[20%] h-[160%] w-[8vw] -rotate-[24deg] bg-gradient-to-b from-white/50 via-white/20 to-transparent blur-[2px]"
          style={{ left: `${l}%`, opacity: 0.55 - i * 0.08 }}
        />
      ))}
    </div>
  );
}
