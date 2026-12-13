import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { IMG } from "../images";
import { CAFE, REVIEWS } from "../lib/data";
import { useAmbient } from "../lib/context";
import { Btn, EASE, Eyebrow, Leaf, Marquee, ParallaxImg, Reveal, Section, SplitWords, TLink } from "../components/ui";
import { LightShafts } from "../components/PageHero";

/* ================================================================ */
function Hero() {
  const { entered } = useAmbient();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const archY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const wordY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.28]);

  return (
    <section ref={ref} className="grain relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-butter px-6 pb-8 pt-32 md:px-12 md:pt-36">
      <LightShafts />

      {/* arched window */}
      <motion.div
        style={{ y: archY }}
        className="absolute right-6 top-28 z-10 h-[52svh] w-[44vw] max-w-[470px] md:right-[7vw] md:top-24 md:h-[72svh] md:w-[32vw]"
      >
        <motion.div
          className="relative h-full w-full"
          initial={{ clipPath: "inset(100% 0 0 0)", opacity: 0 }}
          animate={entered ? { clipPath: "inset(0% 0 0 0)", opacity: 1 } : {}}
          transition={{ duration: 1.8, delay: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="absolute -inset-3 rounded-t-full border border-gold/60" />
          <div className="absolute inset-0 overflow-hidden rounded-t-full bg-leaf shadow-[0_50px_100px_-40px_rgba(15,90,44,0.55)]">
            <motion.img
              src={IMG.hero}
              alt="South Indian filter kaapi at Ettarra Coffee House"
              style={{ scale: imgScale }}
              className="h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* rotating badge */}
        <motion.div
          className="absolute -left-10 bottom-[18%] z-20 h-28 w-28 md:-left-16 md:h-36 md:w-36"
          initial={{ opacity: 0, scale: 0.6 }}
          animate={entered ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 2.0, duration: 1, ease: EASE }}
        >
          <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 text-leaf">
            <defs>
              <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
            </defs>
            <circle cx="60" cy="60" r="58" className="fill-butter/90" />
            <text className="fill-current text-[9.2px] font-medium uppercase" style={{ letterSpacing: "0.22em" }}>
              <textPath href="#circ">South Indian filter · Filter kaapi · Juhu ·</textPath>
            </text>
          </svg>
          <Leaf className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-leaf" />
        </motion.div>

        {/* ₹99 sticker */}
        <motion.div
          className="float-y absolute -right-3 top-[8%] z-20 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-blush text-center text-leaf-deep shadow-lg md:-right-10 md:h-28 md:w-28"
          initial={{ opacity: 0, scale: 0 }}
          animate={entered ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 2.3, duration: 0.9, type: "spring", bounce: 0.5 }}
        >
          <span className="eyebrow !text-[0.55rem]">Kaapi @</span>
          <span className="font-display text-3xl italic leading-none">₹190</span>
        </motion.div>
      </motion.div>

      {/* top-left copy */}
      <div className="relative z-20 max-w-md">
        <motion.p
          className="eyebrow flex items-center gap-3 text-leaf"
          initial={{ opacity: 0, y: 14 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9, duration: 1, ease: EASE }}
        >
          <span className="inline-block h-px w-8 bg-current opacity-60" />
          Juhu · Mumbai
        </motion.p>
        <motion.p
          className="font-deva mt-5 text-4xl text-gold md:text-5xl"
          initial={{ opacity: 0, y: 14 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.1, duration: 1, ease: EASE }}
        >
          चाय + स्नैक्स = रिलैक्स
        </motion.p>
        <motion.p
          className="mt-6 max-w-[22rem] text-base leading-relaxed text-ink/70 md:text-lg"
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.3, duration: 1, ease: EASE }}
        >
          coffee, reimagined over slow South Indian filter kaapi.
        </motion.p>
        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 18 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.5, duration: 1, ease: EASE }}
        >
          <Btn to="/menu">See the menu</Btn>
          <Btn to="/chai-studio" variant="ghost">
            Explore the coffee bar
          </Btn>
        </motion.div>
      </div>

      {/* giant wordmark */}
      <div className="relative z-30 mt-16">
        <motion.div
          style={{ y: wordY }}
          aria-label="Ettarra Coffee House"
          className="w-full"
          initial={{ opacity: 0, y: 40 }}
          animate={entered ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 0.5, ease: EASE }}
        >
          <img
            src={IMG.logo}
            alt="Ettarra Coffee House"
            className="h-auto w-full max-w-[1180px] object-contain"
          />
        </motion.div>
        <div className="mt-8 flex items-end justify-between border-t border-leaf/15 pt-4 text-xs tracking-wide text-ink/60">
          <p className="max-w-[16rem] leading-relaxed">Ground Floor, Juhu Residency Boutique Hotel · Juhu Tara Road, Mumbai 400049</p>
          <div className="flex items-center gap-3">
            <span className="eyebrow !text-[0.62rem]">Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-leaf/20">
              <motion.span
                className="absolute left-0 top-0 block h-4 w-px bg-leaf"
                animate={{ y: [-16, 40] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ */
function Word({ word, p, range }: { word: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {word}
    </motion.span>
  );
}

function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const text =
    "Somewhere in Juhu, a compact corner smells of South Indian filter coffee and warm pastry. Ettarra gives you a reason to slow down, stay a little longer and order one more cup.";
  const words = text.split(" ");
  return (
    <Section tone="cream" className="!py-28 md:!py-44">
      <div className="mx-auto max-w-[1200px]">
        <Eyebrow className="mb-10">Our little idea</Eyebrow>
        <p ref={ref} className="font-display text-[clamp(1.9rem,4.6vw,4.2rem)] leading-[1.15] tracking-tight text-leaf">
          {words.map((w, i) => (
            <Word key={i} word={w} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
          ))}
        </p>

        <div className="mt-20 grid gap-10 border-t border-leaf/15 pt-10 md:grid-cols-3">
          {[
            ["₹1,000", "approximately for two, with a vegetarian menu"],
            ["Your way", "choose strength, milk, sweetness and add-ons"],
            ["Juhu Residency", "ground floor, opposite JW Marriott"],
          ].map(([a, b], i) => (
            <Reveal key={a} delay={i * 0.12}>
              <p className="font-display text-5xl italic text-gold md:text-6xl">{a}</p>
              <p className="mt-3 max-w-[16rem] text-ink/65">{b}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ================================================================ */
const COUNTER = [
  { name: "South Indian Filter Kaapi", note: "Bold, aromatic and frothy", price: "₹190", img: IMG.pour, tag: "Signature" },
  { name: "Baked Vada Pav", note: "Mumbai soul, Ettarra style", price: "₹220", img: IMG.vada, tag: "Bestseller" },
  { name: "Kaappicino", note: "Filter coffee meets cappuccino", price: "₹295", img: IMG.bun, tag: "Modern classic" },
  { name: "Madagascar Hot Chocolate", note: "Rich, balanced and creamy", price: "₹295", img: IMG.paratha, tag: "Comfort" },
];

function Counter() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [max, setMax] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -max]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const m = () => setMax(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth));
    m();
    window.addEventListener("resize", m);
    const t = setTimeout(m, 600);
    return () => {
      window.removeEventListener("resize", m);
      clearTimeout(t);
    };
  }, []);

  return (
    <div ref={ref} className="relative h-[340vh] bg-leaf text-butter">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mb-10 flex items-end justify-between px-6 md:px-12">
          <div>
            <p className="eyebrow mb-4 flex items-center gap-3 text-gold-soft">
              <span className="inline-block h-px w-8 bg-current opacity-60" />
              From the counter
            </p>
            <h2 className="font-display text-5xl italic leading-none md:text-7xl">Fresh, hot, <span className="text-gold-soft">hurried-not.</span></h2>
          </div>
          <div className="hidden md:block">
            <Btn to="/menu" variant="cream">
              Full menu
            </Btn>
          </div>
        </div>

        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 px-6 md:gap-10 md:px-12">
          {COUNTER.map((c, i) => (
            <article key={c.name} className="group relative w-[74vw] shrink-0 md:w-[30vw]" data-cursor="Taste">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem]">
                <img src={c.img} alt={c.name} className="h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-silk)] group-hover:scale-110" />
                <span className="absolute left-1/2 top-[14%] -translate-x-1/2 rounded-full bg-butter/90 px-4 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-leaf">
                  {c.tag}
                </span>
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-butter/20 pb-4">
                <div>
                  <p className="eyebrow !text-[0.6rem] text-gold-soft/80">0{i + 1}</p>
                  <h3 className="font-display text-3xl italic md:text-4xl">{c.name}</h3>
                  <p className="mt-1 text-sm text-butter/65">{c.note}</p>
                </div>
                <p className="font-display text-2xl text-gold-soft">{c.price}</p>
              </div>
            </article>
          ))}
          <div className="flex w-[40vw] shrink-0 items-center md:w-[18vw]">
            <TLink to="/menu" className="font-display text-4xl italic text-gold-soft underline decoration-1 underline-offset-8">
              and more →
            </TLink>
          </div>
        </motion.div>

        <div className="mx-6 mt-10 h-px bg-butter/15 md:mx-12">
          <motion.div className="h-px bg-gold-soft" style={{ width: bar }} />
        </div>
      </div>
    </div>
  );
}

/* ================================================================ */
function RainBand() {
  const { soundOn, toggleSound } = useAmbient();
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-leaf-deep">
      <ParallaxImg src={IMG.rain} alt="Rain on the café window" className="absolute inset-0" amount={14} />
      <div className="absolute inset-0 bg-gradient-to-b from-leaf-deep/70 via-leaf-deep/45 to-leaf-deep/80" />
      <div className="relative z-10 px-6 text-center text-butter">
        <Eyebrow className="mb-8 justify-center !text-gold-soft">The Juhu mood</Eyebrow>
        <SplitWords
          text="When it rains,|*coffee tastes* different."
          emClass="italic text-gold-soft"
          className="font-display text-[clamp(2.8rem,8vw,8rem)] leading-[0.95]"
        />
        <Reveal delay={0.3} className="mt-10">
          <p className="mx-auto max-w-lg text-lg text-butter/80">
            Close your eyes for a second. Hear it? That's Mumbai's favourite season, humming outside the glass.
          </p>
          <button
            onClick={toggleSound}
            className="mt-10 inline-flex items-center gap-3 rounded-full border border-butter/40 bg-butter/10 px-8 py-4 text-sm tracking-wide text-butter backdrop-blur-md transition hover:bg-butter hover:text-leaf"
          >
            <span aria-hidden>{soundOn ? "🌧" : "☁️"}</span>
            {soundOn ? "Quiet the rain" : "Turn the rain up"}
          </button>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================ */
function CafeTeaser() {
  return (
    <Section tone="cream">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid items-end gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow className="mb-8">The space</Eyebrow>
            <SplitWords
              text="Mumbai's streets,|*indoors.*"
              className="font-display text-[clamp(2.8rem,7vw,6.6rem)] leading-[0.95] text-leaf"
            />
          </div>
          <Reveal className="md:col-span-5" delay={0.2}>
            <p className="max-w-md text-lg leading-relaxed text-ink/70">
              Arched corners, warm interiors and South Indian details. It is calm, compact and nothing like a typical café.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-16" y={60}>
          <div className="relative overflow-hidden rounded-[2rem]" data-cursor="Explore">
            <ParallaxImg src={IMG.interior} alt="Inside Ettarra Coffee House in Juhu" className="aspect-[16/9] md:aspect-[21/9]" amount={8} />
            <div className="absolute inset-x-0 bottom-0 flex flex-col items-start justify-between gap-4 bg-gradient-to-t from-leaf-deep/80 to-transparent p-6 text-butter md:flex-row md:items-end md:p-10">
              <p className="font-display text-2xl italic md:text-4xl">“Filter kaapi · Modern South Indian”</p>
              <Btn to="/the-cafe" variant="cream">
                Step inside
              </Btn>
            </div>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {[
            ["Warm interiors", "A compact corner for long conversations."],
            ["South Indian soul", "Filter coffee served with familiar warmth."],
            ["Juhu, Mumbai", "A coffee house opposite JW Marriott."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.12}>
              <div className="border-t border-leaf/20 pt-5">
                <p className="font-display text-2xl italic text-leaf">{t}</p>
                <p className="mt-2 text-ink/65">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ================================================================ */
function ReviewsTeaser() {
  const picks = [REVIEWS[0], REVIEWS[2], REVIEWS[3]];
  return (
    <Section tone="butter" className="overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Eyebrow className="mb-8">Kind words</Eyebrow>
            <SplitWords
              text="Juhu *says* it best."
              className="font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] text-leaf"
            />
          </div>
          <Reveal>
            <Btn to="/reviews" variant="ghost">
              All reviews
            </Btn>
          </Reveal>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {picks.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.12}>
              <figure className="relative flex h-full flex-col justify-between rounded-[1.75rem] bg-paper p-8 shadow-[0_30px_60px_-40px_rgba(15,90,44,0.4)] transition-transform duration-700 hover:-translate-y-2">
                <span className="font-display absolute right-7 top-3 text-8xl italic leading-none text-gold/30">”</span>
                <p className="font-display relative text-xl leading-snug text-leaf md:text-[1.4rem]">{r.text}</p>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-leaf font-display italic text-butter">
                    {r.name[0]}
                  </span>
                  <span>
                    <span className="block text-sm font-medium">{r.name}</span>
                    <span className="block text-xs text-ink/55">★★★★★ · {r.when}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ================================================================ */
function Closing() {
  return (
    <Section tone="leaf" className="overflow-hidden text-center">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 h-[60vmax] w-[60vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-leaf-bright/30 blur-[120px]" />
      <div className="relative mx-auto max-w-5xl">
        <p className="font-deva mb-6 text-3xl text-gold-soft">आइए, एक कप चाय हो जाए</p>
        <SplitWords
          text="Take a|*chill pill.*"
          emClass="italic text-gold-soft"
          className="font-display text-[clamp(3.4rem,11vw,10rem)] leading-[0.9]"
        />
        <Reveal delay={0.3} className="mt-12">
          <address className="mx-auto max-w-xl text-lg not-italic leading-relaxed text-butter/75">{CAFE.address}</address>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Btn to="/visit" variant="cream">
              Plan your visit
            </Btn>
            <Btn href={`tel:${CAFE.phone}`} variant="gold">
              Call {CAFE.phoneDisplay}
            </Btn>
          </div>
          <p className="mx-auto mt-10 max-w-md text-xs leading-relaxed text-butter/50">
            Inside a private business park: access may be limited to building occupants and their guests. Please check entry policy first.
          </p>
        </Reveal>
      </div>
    </Section>
  );
}

/* ================================================================ */
export default function Home() {
  return (
    <>
      <Hero />
      <div className="border-y border-leaf/10 bg-cream py-6 font-display text-4xl italic text-leaf md:text-6xl">
        <Marquee items={["South Indian Filter Kaapi", "Espresso", "Cappuccino", "Hazelnut Frappe", "Vietnamese Frappe", "Baked Vada Pav", "Croissant", "Banana Chips"]} />
      </div>
      <Statement />
      <Counter />
      <RainBand />
      <CafeTeaser />
      <ReviewsTeaser />
      <Closing />
    </>
  );
}
