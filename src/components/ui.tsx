import { useRef, type ReactNode } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "motion/react";
import { cn } from "../utils/cn";
import { usePageNav } from "../lib/context";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
export function Reveal({
  children,
  delay = 0,
  y = 40,
  className,
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Word-by-word masked headline. "|" = line break, *word* = italic gold. */
export function SplitWords({
  text,
  as = "h2",
  className,
  delay = 0,
  emClass = "italic text-gold",
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  emClass?: string;
}) {
  const Tag = as;
  let em = false;
  let n = 0;
  const lines = text.split("|").map((line) =>
    line
      .trim()
      .split(" ")
      .map((raw) => {
        let w = raw;
        if (w.startsWith("*")) {
          em = true;
          w = w.slice(1);
        }
        const closes = w.endsWith("*");
        if (closes) w = w.slice(0, -1);
        const isEm = em;
        if (closes) em = false;
        return { w, isEm, i: n++ };
      })
  );
  return (
    <Tag className={className} aria-label={text.replace(/[|*]/g, " ")}>
      {lines.map((words, li) => (
        <span key={li} className="block" aria-hidden>
          {words.map(({ w, isEm, i }) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-bottom">
              <motion.span
                className={cn("inline-block", isEm && emClass)}
                initial={{ y: "115%", rotate: 4 }}
                whileInView={{ y: "0%", rotate: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 1.1, delay: delay + i * 0.06, ease: EASE }}
              >
                {w}
              </motion.span>
              {"\u00A0"}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Reveal y={16}>
      <p className={cn("eyebrow flex items-center gap-3 text-leaf", className)}>
        <span className="inline-block h-px w-8 bg-current opacity-60" />
        {children}
      </p>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
export function ParallaxImg({
  src,
  alt,
  className,
  amount = 10,
  imgClass,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
  imgClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        style={{ y, scale: 1 + amount / 45 }}
        className={cn("absolute inset-0 h-full w-full object-cover", imgClass)}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
export function TLink({
  to,
  children,
  className,
  onClick,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const { go } = usePageNav();
  return (
    <a
      href={`#${to}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.();
        go(to);
      }}
    >
      {children}
    </a>
  );
}

type BtnProps = {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: "leaf" | "ghost" | "cream" | "gold";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

const ARROW = (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function Btn({ children, to, href, onClick, variant = "leaf", className, type = "button", disabled }: BtnProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.4 });
  const ref = useRef<HTMLDivElement>(null);

  const styles = {
    leaf: "bg-leaf text-butter border-leaf",
    ghost: "bg-transparent text-leaf border-leaf/40",
    cream: "bg-butter text-leaf border-butter",
    gold: "bg-gold text-leaf-deep border-gold",
  }[variant];
  const fill = {
    leaf: "bg-gold",
    ghost: "bg-leaf",
    cream: "bg-gold-soft",
    gold: "bg-butter",
  }[variant];
  const hoverText = variant === "ghost" ? "group-hover/btn:text-butter" : variant === "leaf" ? "group-hover/btn:text-leaf-deep" : "";

  const inner = (
    <span
      className={cn(
        "group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-7 py-4 text-sm font-medium tracking-wide transition-colors duration-500",
        styles,
        hoverText,
        disabled && "opacity-50",
        className
      )}
    >
      <span
        className={cn(
          "absolute inset-0 -z-0 translate-y-full rounded-[50%_50%_0_0/60%_60%_0_0] transition-transform duration-[650ms] ease-[var(--ease-silk)] group-hover/btn:translate-y-0 group-hover/btn:rounded-none",
          fill
        )}
      />
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 transition-transform duration-500 group-hover/btn:translate-x-1">{ARROW}</span>
    </span>
  );

  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const leave = () => {
    mx.set(0);
    my.set(0);
  };

  let el: ReactNode;
  if (to)
    el = (
      <TLink to={to} className="inline-block">
        {inner}
      </TLink>
    );
  else if (href)
    el = (
      <a href={href} className="inline-block" target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {inner}
      </a>
    );
  else
    el = (
      <button type={type} onClick={onClick} disabled={disabled} className="inline-block">
        {inner}
      </button>
    );

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={move} onMouseLeave={leave} className="inline-block">
      {el}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
export function Marquee({
  items,
  className,
  slow,
  reverse,
}: {
  items: string[];
  className?: string;
  slow?: boolean;
  reverse?: boolean;
}) {
  const row = (k: string) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k === "b"}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center">
          <span className="px-6 md:px-10">{t}</span>
          <Leaf className="h-[0.5em] w-[0.5em] shrink-0 text-gold" />
        </span>
      ))}
    </div>
  );
  return (
    <div className={cn("overflow-hidden whitespace-nowrap", className)}>
      <div className={cn("marquee-track flex", slow && "slow", reverse && "reverse")}>
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}

export function Leaf({ className }: { className?: string }) {
  // brand-flavoured heart-leaf glyph
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 21s-7-4.6-9.3-9.1C1.1 8.7 2.9 5 6.3 5c2.1 0 3.6 1.2 5.7 3.6C14.1 6.2 15.6 5 17.7 5c3.4 0 5.2 3.700 3.600 6.900C19 16.400 12 21 12 21z" />
    </svg>
  );
}

export function Steam({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none relative h-24 w-24", className)} aria-hidden>
      {[0, 1.4, 2.8].map((d, i) => (
        <span
          key={i}
          className="steam absolute bottom-0 block h-16 w-5 rounded-full bg-white/80"
          style={{ left: `${18 + i * 26}%`, animationDelay: `${d}s` }}
        />
      ))}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "cream",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "cream" | "butter" | "leaf" | "paper" | "sage";
}) {
  const bg = {
    cream: "bg-cream text-ink",
    butter: "bg-butter text-ink",
    leaf: "bg-leaf text-butter",
    paper: "bg-paper text-ink",
    sage: "bg-sage/60 text-ink",
  }[tone];
  return (
    <section id={id} className={cn("relative px-6 py-24 md:px-12 md:py-36", bg, className)}>
      {children}
    </section>
  );
}
