import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { REVIEWS } from "../lib/data";
import { PageHero } from "../components/PageHero";
import { Btn, EASE, Leaf, Marquee, Reveal, Section } from "../components/ui";
import { cn } from "../utils/cn";

const age = (w: string) => {
  if (w.includes("week")) return 1;
  if (w.startsWith("a month")) return 4;
  const m = parseInt(w);
  return Number.isNaN(m) ? 9 : m * 4;
};

function Featured() {
  const pool = REVIEWS.filter((r) => r.text.length > 70);
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % pool.length), 7000);
    return () => clearInterval(t);
  }, [pool.length]);
  const r = pool[i];
  return (
    <Section tone="leaf" className="overflow-hidden !py-28 md:!py-40">
      <div aria-hidden className="pointer-events-none absolute -right-20 top-0 font-display text-[40rem] italic leading-none text-butter/[0.04]">”</div>
      <div className="relative mx-auto max-w-5xl text-center">
        <p className="eyebrow mb-10 text-gold-soft">What the regulars say</p>
        <div className="relative min-h-[18rem] md:min-h-[20rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -30, filter: "blur(8px)" }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <blockquote className="font-display text-[clamp(1.7rem,3.8vw,3.4rem)] italic leading-[1.2]">“{r.text}”</blockquote>
              <figcaption className="mt-10 text-butter/70">
                <span className="text-gold-soft">★★★★★</span> &nbsp; {r.name} · {r.when}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-3">
          {pool.map((_, k) => (
            <button key={k} onClick={() => setI(k)} aria-label={`Review ${k + 1}`} className="group p-2">
              <span className={cn("block h-1.5 rounded-full transition-all duration-700", k === i ? "w-10 bg-gold-soft" : "w-3 bg-butter/30 group-hover:bg-butter/60")} />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default function Reviews() {
  const [tag, setTag] = useState("All");
  const [sort, setSort] = useState<"new" | "long">("new");

  const tags = useMemo(() => {
    const c: Record<string, number> = {};
    REVIEWS.forEach((r) => r.tags.forEach((t) => (c[t] = (c[t] || 0) + 1)));
    return Object.entries(c).sort((a, b) => b[1] - a[1]);
  }, []);

  const list = useMemo(() => {
    const l = REVIEWS.filter((r) => tag === "All" || r.tags.includes(tag));
    return [...l].sort((a, b) => (sort === "new" ? age(a.when) - age(b.when) : b.text.length - a.text.length));
  }, [tag, sort]);

  return (
    <>
      <PageHero
        kicker="Kind words"
        hindi="आपकी बातें"
        title="Juhu says"
        lead="Notes from guests who stop by for South Indian filter coffee, warm service and a compact Juhu café atmosphere."
      />

      <div className="border-b border-leaf/10 bg-cream py-6 font-display text-3xl italic text-leaf md:text-5xl">
        <Marquee slow items={["South Indian filter kaapi", "Warm, thoughtful service", "Compact Juhu café", "Perfect for a coffee date", "Vegetarian favourites", "One more cup"]} />
      </div>

      <Section tone="cream" className="!pt-20">
        <div className="mx-auto max-w-[1300px]">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-2">
              {[["All", REVIEWS.length] as [string, number], ...tags].map(([t, n]) => (
                <button
                  key={t}
                  onClick={() => setTag(t)}
                  className={cn(
                    "relative rounded-full border px-5 py-2.5 text-sm transition-colors duration-500",
                    tag === t ? "border-leaf text-butter" : "border-leaf/20 text-leaf hover:border-leaf/60"
                  )}
                >
                  {tag === t && <motion.span layoutId="rv-pill" className="absolute inset-0 rounded-full bg-leaf" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative z-10">
                    {t} <span className="opacity-50">{n}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3 text-sm text-ink/60">
              Sort
              {(["new", "long"] as const).map((s) => (
                <button key={s} onClick={() => setSort(s)} className={cn("link-grow text-leaf", sort === s && "active")}>
                  {s === "new" ? "Newest" : "Most detailed"}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="columns-1 gap-6 md:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {list.map((r) => (
                <motion.article
                  layout
                  key={r.name}
                  initial={{ opacity: 0, y: 30, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="group mb-6 break-inside-avoid rounded-[1.75rem] border border-leaf/10 bg-paper p-8 shadow-[0_30px_60px_-45px_rgba(15,90,44,0.45)] transition-transform duration-700 hover:-translate-y-1.5"
                >
                  <header className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-leaf font-display text-xl italic text-butter transition-transform duration-700 group-hover:rotate-[360deg]">
                      {r.name[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink">{r.name}</p>
                      <p className="truncate text-xs text-ink/50">{r.meta}</p>
                    </div>
                  </header>
                  <p className="mt-5 flex items-center gap-1 text-gold">
                    {Array.from({ length: r.rating }).map((_, k) => (
                      <Leaf key={k} className="h-3.5 w-3.5" />
                    ))}
                    <span className="ml-2 text-xs text-ink/45">{r.when}</span>
                  </p>
                  <p className="font-display mt-4 text-xl leading-snug text-leaf">{r.text}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {r.tags.map((t) => (
                      <span key={t} className="rounded-full bg-butter px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-leaf">
                        {t}
                      </span>
                    ))}
                  </div>
                  {r.response && (
                    <div className="mt-6 rounded-2xl bg-sage/50 p-4 text-sm leading-relaxed text-ink/75">
                      <p className="eyebrow mb-1.5 !text-[0.58rem] text-leaf">Response from the owner</p>
                      {r.response}
                    </div>
                  )}
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </Section>

      <Featured />

      <Section tone="butter" className="text-center">
        <Reveal>
          <p className="font-display text-[clamp(2.4rem,6vw,5rem)] italic leading-tight text-leaf">Been to Ettarra Juhu?</p>
          <p className="mx-auto mt-5 max-w-md text-lg text-ink/65">Your cup, your words. Drop a review on Google Maps and tell the next person what to order.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Btn href="https://www.google.com/maps/search/?api=1&query=Ettarra+Coffee+House+Juhu" variant="leaf">
              Review on Google
            </Btn>
            <Btn to="/visit" variant="ghost">
              Plan a visit
            </Btn>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
