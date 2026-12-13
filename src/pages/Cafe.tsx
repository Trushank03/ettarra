import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { IMG } from "../images";
import { PageHero } from "../components/PageHero";
import { Btn, EASE, Eyebrow, ParallaxImg, Reveal, Section, SplitWords } from "../components/ui";
import { cn } from "../utils/cn";

function Expander() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mobile = typeof window !== "undefined" && window.innerWidth < 768;
  const width = useTransform(scrollYProgress, [0, 0.7], [mobile ? "68vw" : "30vw", "100vw"]);
  const height = useTransform(scrollYProgress, [0, 0.7], [mobile ? "58vh" : "66vh", "100vh"]);
  const radius = useTransform(scrollYProgress, [0, 0.7], [999, 0]);
  const textOp = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 0.7], [1.25, 1]);

  return (
    <div ref={ref} className="relative h-[240vh] bg-cream">
      <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden">
        <motion.div style={{ width, height, borderTopLeftRadius: radius, borderTopRightRadius: radius }} className="relative overflow-hidden bg-leaf">
          <motion.img src={IMG.interior} alt="Inside Ettarra Coffee House, Juhu" style={{ scale }} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-leaf-deep/70 via-transparent to-transparent" />
          <motion.div style={{ opacity: textOp }} className="absolute inset-x-0 bottom-0 p-8 text-butter md:p-16">
            <p className="eyebrow mb-3 text-gold-soft">Step inside</p>
            <p className="font-display max-w-3xl text-4xl italic leading-tight md:text-7xl">Coffee + Conversation = Ettarra.</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

const DAY = [
  { t: "Morning", h: "The first kettle", p: "Ginger gets crushed, milk comes to a slow boil, and the corridor outside starts to smell like a better day. Laptops open; cups arrive.", c: "bg-gold" },
  { t: "Afternoon", h: "The Juhu pause", p: "A baked vada pav, a chilled frappe or a warm kaapi, shared around a small table while the neighbourhood passes by.", c: "bg-leaf-bright" },
  { t: "Evening", h: "A Juhu conversation", p: "When the Juhu evening settles in, the tables fill for kaapi, fusion bites and conversations that outlast the first cup.", c: "bg-blush" },
];

function Day() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const line = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <Section tone="butter">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow className="mb-8">A day, here</Eyebrow>
        <SplitWords text="From first kettle *to last* cup." className="font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] text-leaf" />
        <div ref={ref} className="relative mt-20 pl-10 md:pl-24">
          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-leaf/15 md:left-[27px]">
            <motion.div className="w-px bg-leaf" style={{ height: line }} />
          </div>
          <div className="space-y-24">
            {DAY.map((d) => (
              <Reveal key={d.t}>
                <div className="relative">
                  <span className={cn("absolute -left-10 top-3 h-4 w-4 rounded-full ring-8 ring-butter md:-left-24 md:ml-5", d.c)} />
                  <p className="eyebrow text-gold">{d.t}</p>
                  <h3 className="font-display mt-3 text-4xl italic text-leaf md:text-6xl">{d.h}</h3>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink/70">{d.p}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

const GALLERY = [
  { src: IMG.interior, alt: "Green tile counter and arched doorway", span: "md:col-span-7 aspect-[4/3]" },
  { src: IMG.hero, alt: "Ettarra coffee and cafe interior", span: "md:col-span-5 aspect-[4/5]" },
  { src: IMG.vada, alt: "Ettarra coffee and food", span: "md:col-span-4 aspect-[4/5]" },
  { src: IMG.rain, alt: "Rain on the window", span: "md:col-span-8 aspect-[4/3]" },
  { src: IMG.pour, alt: "Fresh coffee being served", span: "md:col-span-5 aspect-square" },
  { src: IMG.spices, alt: "Coffee, honestly", span: "md:col-span-3 aspect-[3/4]" },
];

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % GALLERY.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + GALLERY.length) % GALLERY.length));
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <Section tone="cream">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow className="mb-8">Gallery</Eyebrow>
            <SplitWords text="Little *moments.*" className="font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] text-leaf" />
          </div>
          <p className="max-w-xs text-ink/60">Tap any frame to see it full-size. Use the arrow keys to wander.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 0.08} className={g.span.split(" ")[0]}>
              <button onClick={() => setOpen(i)} data-cursor="View" className={cn("group relative block w-full overflow-hidden rounded-[1.5rem]", g.span.split(" ").slice(1).join(" "))}>
                <motion.img layoutId={`g-${i}`} src={g.src} alt={g.alt} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-[1.07]" />
                <span className="absolute inset-0 bg-leaf/0 transition-colors duration-700 group-hover:bg-leaf/15" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[95] flex items-center justify-center bg-leaf-deep/92 p-4 backdrop-blur-md md:p-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.img
              layoutId={`g-${open}`}
              src={GALLERY[open].src}
              alt={GALLERY[open].alt}
              className="max-h-full max-w-full rounded-2xl object-contain shadow-2xl"
              transition={{ duration: 0.7, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
            />
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-butter/70">{GALLERY[open].alt}</p>
            <button className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-butter/30 text-2xl text-butter hover:bg-butter hover:text-leaf" aria-label="Close">
              ×
            </button>
            <button
              className="absolute left-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-butter/30 text-butter hover:bg-butter hover:text-leaf"
              aria-label="Previous"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open - 1 + GALLERY.length) % GALLERY.length);
              }}
            >
              ←
            </button>
            <button
              className="absolute right-4 top-1/2 h-12 w-12 -translate-y-1/2 rounded-full border border-butter/30 text-butter hover:bg-butter hover:text-leaf"
              aria-label="Next"
              onClick={(e) => {
                e.stopPropagation();
                setOpen((open + 1) % GALLERY.length);
              }}
            >
              →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

export default function Cafe() {
  return (
    <>
      <PageHero
        kicker="The café"
        hindi="हमारा कोना"
        title="A pause, designed"
        lead="In Juhu Residency Boutique Hotel, Ettarra reimagines South Indian filter coffee through a calm, compact and modern coffee-house setting."
      />

      <Expander />

      <Section tone="cream" className="!pt-10">
        <div className="mx-auto grid max-w-[1300px] gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow className="mb-8">The concept</Eyebrow>
            <SplitWords text="Not your *usual* office café." className="font-display text-[clamp(2.6rem,5.6vw,5rem)] leading-[1] text-leaf" />
          </div>
          <div className="space-y-7 text-lg leading-relaxed text-ink/70 md:col-span-6 md:col-start-7 md:pt-24">
            <Reveal>
              <p>
                Step into a warm, intimate corner where South Indian coffee meets Mumbai's easy café rhythm. The compact room is designed for solo coffees, close catch-ups and one more conversation.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p>
                Ettarra serves authentic South Indian filter coffee with fusion frappes, cappuccinos and espresso, alongside vegetarian bites plated for an unhurried pause.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-[1300px] gap-6 md:grid-cols-3">
          {[
            { img: IMG.interior, t: "Warm light, green glow", d: "A counter that lights up the room like a lantern." },
            { img: IMG.spices, t: "Spices, honestly", d: "Ginger, cardamom, tulsi — crushed fresh for each pot." },
            { img: IMG.pour, t: "The pour", d: "The ritual: tall, steaming, never rushed." },
          ].map((c, i) => (
            <Reveal key={c.t} delay={i * 0.12}>
              <div data-cursor="Look">
                <ParallaxImg src={c.img} alt={c.t} className="aspect-[4/5] rounded-t-[999px] rounded-b-2xl" amount={7} />
                <p className="font-display mt-5 text-3xl italic text-leaf">{c.t}</p>
                <p className="mt-1 text-ink/60">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Day />
      <Gallery />

      <Section tone="leaf">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-gold-soft">Good to know</p>
            <SplitWords text="Before you *come by*" emClass="italic text-gold-soft" className="font-display text-[clamp(2.6rem,6vw,5.4rem)] leading-[1]" />
          </div>
          <Reveal>
            <p className="text-lg leading-relaxed text-butter/80">
              The café is located on the ground floor of Juhu Residency Boutique Hotel, opposite JW Marriott. It has limited seating and is popular during peak hours, so off-peak visits are recommended.
            </p>
            <div className="mt-8">
              <Btn to="/visit" variant="cream">
                Directions & contact
              </Btn>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
