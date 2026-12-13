import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { PageHero } from "../components/PageHero";
import { Btn, EASE, Reveal, Section } from "../components/ui";
import { CAFE } from "../lib/data";
import { cn } from "../utils/cn";

type Opt<T extends string> = { id: T; label: string; hint: string };

const SIZES: Opt<"chhoti" | "badi">[] = [
  { id: "chhoti", label: "Chhoti", hint: "A quick sip" },
  { id: "badi", label: "Badi", hint: "A long chat" },
];
const MILKS: Opt<"regular" | "thick" | "light">[] = [
  { id: "regular", label: "Regular", hint: "Balanced" },
  { id: "thick", label: "Thick", hint: "Creamy, full" },
  { id: "light", label: "Doodh kam", hint: "Lighter, tea-forward" },
];
const SUGARS: Opt<"full" | "kam" | "none">[] = [
  { id: "full", label: "Regular", hint: "Proper sweet" },
  { id: "kam", label: "Kam chini", hint: "Half the sweet" },
  { id: "none", label: "No sugar", hint: "Pure & honest" },
];
const PATTIS: Opt<"regular" | "kadak">[] = [
  { id: "regular", label: "Smooth", hint: "Balanced" },
  { id: "kadak", label: "Strong", hint: "Bold, dark" },
];
const ADDONS = [
  { id: "Jaggery", color: "#8a4b1e", price: 10 },
  { id: "Elaichi", color: "#7fa05a", price: 10 },
  { id: "Cardamom", color: "#2f6a35", price: 10 },
  { id: "Lemongrass", color: "#a6c15a", price: 15 },
  { id: "Kesar", color: "#e08a1e", price: 25 },
  { id: "Cinnamon", color: "#9b5a35", price: 10 },
];

function liquid(milk: string, patti: string) {
  const l = { regular: 52, thick: 61, light: 44 }[milk as "regular"] - (patti === "kadak" ? 9 : 0);
  const s = { regular: 46, thick: 50, light: 42 }[milk as "regular"] + (patti === "kadak" ? 6 : 0);
  return `hsl(30 ${s}% ${l}%)`;
}

const SPECKS = [
  [95, 240], [130, 262], [175, 250], [200, 230], [115, 200], [160, 215], [140, 285], [190, 275], [105, 270], [205, 255],
];

function Cup({
  size,
  milk,
  patti,
  addons,
}: {
  size: string;
  milk: string;
  patti: string;
  addons: string[];
}) {
  const color = liquid(milk, patti);
  const top = size === "badi" ? 128 : 172;
  const picked = ADDONS.filter((a) => addons.includes(a.id));
  return (
    <div className="relative mx-auto aspect-[300/340] w-full max-w-[420px]">
      {/* steam */}
      <div className="pointer-events-none absolute left-1/2 top-[2%] h-28 w-40 -translate-x-1/2">
        {[0, 1.5, 3].map((d, i) => (
          <span key={i} className="steam absolute bottom-0 block h-20 w-5 rounded-full bg-white" style={{ left: `${22 + i * 26}%`, animationDelay: `${d}s` }} />
        ))}
      </div>
      <svg viewBox="0 0 300 340" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <clipPath id="glass">
            <path d="M60 90 L240 90 L218 280 Q216 296 200 296 L100 296 Q84 296 82 280 Z" />
          </clipPath>
          <linearGradient id="shine" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".55" />
            <stop offset=".25" stopColor="#fff" stopOpacity="0" />
            <stop offset=".85" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" stopOpacity=".25" />
          </linearGradient>
        </defs>
        <ellipse cx="150" cy="306" rx="112" ry="14" fill="#0f5a2c" opacity=".16" />
        <ellipse cx="150" cy="300" rx="96" ry="10" fill="#fbf2c4" stroke="#c99a3b" strokeOpacity=".5" />

        <g clipPath="url(#glass)">
          <rect x="0" y="0" width="300" height="340" fill="#fffcee" fillOpacity=".5" />
          <motion.g initial={false} animate={{ y: top }} transition={{ type: "spring", stiffness: 70, damping: 16 }}>
            <motion.rect x="-10" y="0" width="320" height="260" initial={false} animate={{ fill: color }} transition={{ duration: 0.9 }} />
            <motion.path
              d="M0 0 Q37 -12 75 0 T150 0 T225 0 T300 0 T375 0 T450 0 V14 H0Z"
              initial={false}
              animate={{ fill: color, x: [0, -150] }}
              transition={{ fill: { duration: 0.9 }, x: { duration: 4, repeat: Infinity, ease: "linear" } }}
              style={{ translateY: -10 }}
            />
            <motion.ellipse cx="150" cy="3" rx="92" ry="6" fill="#fff" initial={false} animate={{ opacity: milk === "thick" ? 0.5 : milk === "regular" ? 0.28 : 0.12 }} />
            {/* ingredient specks */}
            <AnimatePresence>
              {picked.flatMap((a, i) =>
                [0, 1, 2].map((k) => {
                  const [sx, sy] = SPECKS[(i * 3 + k) % SPECKS.length];
                  return (
                    <motion.circle
                      key={a.id + k}
                      cx={sx}
                      cy={sy - top}
                      r={3 + ((i + k) % 3)}
                      fill={a.color}
                      initial={{ opacity: 0, cy: -60 }}
                      animate={{ opacity: 0.9, cy: sy - top }}
                      exit={{ opacity: 0, cy: sy - top + 30 }}
                      transition={{ duration: 1.2, delay: k * 0.12, ease: EASE }}
                    />
                  );
                })
              )}
            </AnimatePresence>
          </motion.g>
          <rect x="0" y="0" width="300" height="340" fill="url(#shine)" />
        </g>
        <path d="M60 90 L240 90 L218 280 Q216 296 200 296 L100 296 Q84 296 82 280 Z" fill="none" stroke="#0f5a2c" strokeOpacity=".35" strokeWidth="2" />
        <path d="M56 90 H244" stroke="#0f5a2c" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
        {/* brand band */}
        <g opacity=".92">
          <path d="M70 150 L230 150 L225 195 L75 195Z" fill="#0f5a2c" opacity={0} />
        </g>
      </svg>

      {/* floating add-on tags */}
      <AnimatePresence>
        {picked.map((a, i) => {
          const left = i % 2 === 0;
          return (
            <motion.span
              key={a.id}
              className="absolute rounded-full border border-leaf/20 bg-paper px-3 py-1 text-xs text-leaf shadow-md"
              style={{ top: `${22 + Math.floor(i / 2) * 15}%`, [left ? "left" : "right"]: "-2%" }}
              initial={{ opacity: 0, scale: 0.4, x: left ? -20 : 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
            >
              <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: a.color }} />
              {a.id}
            </motion.span>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function Group<T extends string>({
  title,
  step,
  options,
  value,
  onChange,
  id,
}: {
  title: string;
  step: string;
  options: Opt<T>[];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <Reveal>
      <div className="border-t border-leaf/15 py-8">
        <p className="mb-5 flex items-baseline gap-4">
          <span className="eyebrow text-gold">{step}</span>
          <span className="font-display text-3xl italic text-leaf">{title}</span>
        </p>
        <div className="flex flex-wrap gap-3">
          {options.map((o) => {
            const on = o.id === value;
            return (
              <button
                key={o.id}
                onClick={() => onChange(o.id)}
                className={cn(
                  "relative rounded-2xl border px-5 py-3.5 text-left transition-colors duration-500",
                  on ? "border-leaf text-butter" : "border-leaf/20 text-leaf hover:border-leaf/60"
                )}
              >
                {on && (
                  <motion.span layoutId={`sel-${id}`} className="absolute inset-0 rounded-2xl bg-leaf" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative z-10 block text-sm font-medium">{o.label}</span>
                <span className={cn("relative z-10 block text-xs", on ? "text-butter/70" : "text-ink/50")}>{o.hint}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Reveal>
  );
}

function Meter({ label, v }: { label: string; v: number }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs uppercase tracking-[0.18em] text-ink/55">
        <span>{label}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-leaf/10">
        <motion.div className="h-full rounded-full bg-leaf" initial={false} animate={{ width: `${Math.max(6, v * 100)}%` }} transition={{ type: "spring", stiffness: 90, damping: 16 }} />
      </div>
    </div>
  );
}

export default function ChaiStudio() {
  const [size, setSize] = useState<"chhoti" | "badi">("badi");
  const [milk, setMilk] = useState<"regular" | "thick" | "light">("regular");
  const [sugar, setSugar] = useState<"full" | "kam" | "none">("kam");
  const [patti, setPatti] = useState<"regular" | "kadak">("kadak");
  const [addons, setAddons] = useState<string[]>(["Elaichi"]);
  const [name, setName] = useState("");
  const [copied, setCopied] = useState(false);
  const [favs, setFavs] = useState<string[]>([]);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem("ettarra-favs") || "[]"));
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = (id: string) => setAddons((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));

  const price = useMemo(
    () => (size === "badi" ? 99 : 69) + (milk === "thick" ? 10 : 0) + addons.reduce((s, a) => s + (ADDONS.find((x) => x.id === a)?.price ?? 0), 0),
    [size, milk, addons]
  );

  const meters = {
    Strength: patti === "kadak" ? 0.92 : 0.55,
    Sweetness: { full: 0.95, kam: 0.5, none: 0.05 }[sugar],
    Creaminess: { thick: 1, regular: 0.6, light: 0.3 }[milk],
    Spice: Math.min(1, 0.1 + addons.length * 0.22),
  };

  const title = name.trim() ? `${name.trim()}'s coffee` : "My coffee";
  const summary = `${title}: ${size === "badi" ? "Badi" : "Chhoti"}, ${
    { regular: "regular milk", thick: "thick milk", light: "doodh kam" }[milk]
  }, ${{ full: "regular sugar", kam: "less sugar", none: "no sugar" }[sugar]}, ${patti === "kadak" ? "strong" : "regular"} strength${
    addons.length ? ", with " + addons.join(", ") : ""
  } — ₹${price}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const save = () => {
    const next = [summary, ...favs.filter((f) => f !== summary)].slice(0, 4);
    setFavs(next);
    try {
      localStorage.setItem("ettarra-favs", JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const surprise = () => {
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    setSize(pick(["chhoti", "badi"] as const));
    setMilk(pick(["regular", "thick", "light"] as const));
    setSugar(pick(["full", "kam", "none"] as const));
    setPatti(pick(["regular", "kadak"] as const));
    const shuffled = [...ADDONS].sort(() => Math.random() - 0.5).slice(0, 1 + Math.floor(Math.random() * 3));
    setAddons(shuffled.map((a) => a.id));
  };

  return (
    <>
      <PageHero
        hindi="कॉफ़ी"
        kicker="The coffee bar"
        lead="The Ettarra signature: South Indian coffee through a modern lens. Choose your drink, make it yours, and carry the slip to the counter."
        title="Make it yours"
      >
        <Btn onClick={surprise} variant="ghost">
          Surprise me
        </Btn>
      </PageHero>

      <Section tone="cream" className="!pt-16 md:!pt-24">
        <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12">
          {/* stage */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-28">
              <div className="grain relative overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-butter px-8 pb-10 pt-24">
                <div className="absolute inset-x-8 top-8 h-[70%] rounded-t-full border border-gold/40" />
                <Cup size={size} milk={milk} patti={patti} addons={addons} />
                <p className="font-display relative mt-6 text-center text-3xl italic text-leaf">{title}</p>
                <p className="relative mt-1 text-center text-sm text-ink/55">
                  {size === "badi" ? "Badi" : "Chhoti"} · {patti === "kadak" ? "Kadak" : "Regular"} patti
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5">
                {Object.entries(meters).map(([k, v]) => (
                  <Meter key={k} label={k} v={v} />
                ))}
              </div>
            </div>
          </div>

          {/* controls */}
          <div className="md:col-span-7">
            <Reveal>
              <label className="mb-8 block">
                <span className="eyebrow text-gold">Name your cup</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value.slice(0, 18))}
                  placeholder="Your name (optional)"
                  className="font-display mt-3 w-full border-b border-leaf/30 bg-transparent pb-3 text-3xl italic text-leaf placeholder:text-leaf/25 focus:border-leaf focus:outline-none"
                />
              </label>
            </Reveal>

            <Group id="size" step="01" title="Size" options={SIZES} value={size} onChange={setSize} />
            <Group id="milk" step="02" title="Milk" options={MILKS} value={milk} onChange={setMilk} />
            <Group id="sugar" step="03" title="Sugar" options={SUGARS} value={sugar} onChange={setSugar} />
            <Group id="patti" step="04" title="Coffee strength" options={PATTIS} value={patti} onChange={setPatti} />

            <Reveal>
              <div className="border-t border-leaf/15 py-8">
                <p className="mb-5 flex items-baseline gap-4">
                  <span className="eyebrow text-gold">05</span>
                  <span className="font-display text-3xl italic text-leaf">Add-ons</span>
                  <span className="text-xs text-ink/50">pick as many as you like</span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {ADDONS.map((a) => {
                    const on = addons.includes(a.id);
                    return (
                      <motion.button
                        key={a.id}
                        whileTap={{ scale: 0.92 }}
                        onClick={() => toggle(a.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm transition-colors duration-400",
                          on ? "border-leaf bg-leaf text-butter" : "border-leaf/25 text-leaf hover:border-leaf/70"
                        )}
                      >
                        <span className="h-2.5 w-2.5 rounded-full" style={{ background: a.color }} />
                        {a.id}
                        <span className={cn("text-xs", on ? "text-butter/60" : "text-ink/40")}>+₹{a.price}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </Reveal>

            {/* order slip */}
            <Reveal>
              <div className="relative mt-6 rounded-[1.5rem] bg-paper p-8 shadow-[0_40px_80px_-50px_rgba(15,90,44,0.5)] [mask-image:radial-gradient(circle_10px_at_0_50%,transparent_98%,#000),radial-gradient(circle_10px_at_100%_50%,transparent_98%,#000)] [mask-composite:intersect]">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow text-gold">Order slip · Ettarra Juhu</p>
                    <p className="font-display mt-3 text-3xl italic text-leaf">{title}</p>
                  </div>
                  <motion.p key={price} initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-display text-5xl text-leaf">
                    ₹{price}
                  </motion.p>
                </div>
                <div className="my-6 border-t border-dashed border-leaf/30" />
                <ul className="space-y-1.5 text-ink/75">
                  <li>{size === "badi" ? "Badi" : "Chhoti"} · {{ regular: "Regular milk", thick: "Thick milk", light: "Light milk" }[milk]}</li>
                  <li>{{ full: "Regular sugar", kam: "Less sugar", none: "No sugar" }[sugar]} · {patti === "kadak" ? "Strong" : "Smooth"} strength</li>
                  <li>{addons.length ? addons.join(" · ") : "No add-ons"}</li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Btn onClick={copy}>{copied ? "Copied ✓" : "Copy order"}</Btn>
                  <Btn onClick={save} variant="ghost">
                    Save favourite
                  </Btn>
                  <Btn href={`tel:${CAFE.phone}`} variant="gold">
                    Call the counter
                  </Btn>
                </div>
                <p className="mt-5 text-xs text-ink/45">Prices are indicative. Show this slip at the counter, or read it out to the team.</p>
              </div>
            </Reveal>

            <AnimatePresence>
              {favs.length > 0 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-10 overflow-hidden">
                  <p className="eyebrow mb-4 text-gold">Your saved cups</p>
                  <ul className="space-y-2">
                    {favs.map((f) => (
                      <li key={f} className="rounded-xl border border-leaf/15 bg-butter/50 px-4 py-3 text-sm text-ink/75">
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Section>
    </>
  );
}
