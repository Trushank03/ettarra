import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MENU } from "../lib/data";
import { PageHero } from "../components/PageHero";
import { Btn, EASE, Marquee, Reveal, Section, SplitWords } from "../components/ui";
import { cn } from "../utils/cn";
import { IMG } from "../images";

export default function Menu() {
  const [active, setActive] = useState(MENU[0].id);
  const cat = MENU.find((c) => c.id === active)!;

  return (
    <>
      <PageHero
        kicker="The menu"
        hindi="मेन्यू"
        title="From the counter"
        lead="Filter kaapi first, always. Then whatever your hunger — or your Juhu afternoon — asks for. Vegetarian favourites, South Indian soul and a modern coffee-house twist."
      />

      {/* tabs */}
      <div className="sticky top-[68px] z-30 border-b border-leaf/10 bg-cream/85 backdrop-blur-xl transition-[top] duration-500 md:top-[76px] [html[data-nav=hidden]_&]:top-0 md:[html[data-nav=hidden]_&]:top-0">
        <div className="mx-auto flex max-w-[1500px] gap-2 overflow-x-auto px-6 py-4 md:px-12 [scrollbar-width:none]">
          {MENU.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={cn(
                "relative shrink-0 rounded-full px-6 py-2.5 text-sm tracking-wide transition-colors duration-500",
                active === c.id ? "text-butter" : "text-leaf hover:text-leaf-bright"
              )}
            >
              {active === c.id && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-leaf" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {c.title}
                <span className="font-deva text-base opacity-60">{c.hindi}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Section tone="cream" className="!pt-16 md:!pt-24">
        <div className="mx-auto grid max-w-[1400px] gap-14 md:grid-cols-12">
          {/* sticky image */}
          <div className="md:col-span-5">
            <div className="md:sticky md:top-40">
              <div className="relative mx-auto aspect-[4/5] max-w-[480px]">
                <div className="absolute -inset-3 rounded-t-full border border-gold/50" />
                <div className="absolute inset-0 overflow-hidden rounded-t-full bg-sage">
                  <AnimatePresence mode="popLayout">
                    <motion.img
                      key={cat.id}
                      src={cat.image}
                      alt={cat.title}
                      className="absolute inset-0 h-full w-full object-cover"
                      initial={{ opacity: 0, scale: 1.18 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.1, ease: EASE }}
                    />
                  </AnimatePresence>
                </div>
                <motion.div
                  key={cat.id + "t"}
                  className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-leaf px-7 py-3 font-display text-2xl italic text-butter shadow-xl"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
                >
                  {cat.title}
                </motion.div>
              </div>
            </div>
          </div>

          {/* list */}
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: EASE }}
              >
                <p className="font-deva text-5xl text-gold md:text-6xl">{cat.hindi}</p>
                <p className="mt-4 max-w-lg text-lg text-ink/70">{cat.blurb}</p>
                <ul className="mt-12">
                  {cat.items.map((it, i) => (
                    <motion.li
                      key={it.name}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.07, duration: 0.8, ease: EASE }}
                      className="group border-b border-leaf/12 py-6 transition-all duration-500 hover:bg-butter/60 hover:px-4"
                    >
                      <div className="flex items-baseline gap-3">
                        <h3 className="font-display text-2xl italic text-leaf md:text-[1.9rem]">{it.name}</h3>
                        {it.tag && (
                          <span className="rounded-full border border-gold/50 px-3 py-0.5 text-[0.6rem] font-medium uppercase tracking-[0.18em] text-gold">
                            {it.tag}
                          </span>
                        )}
                        <span className="relative top-[-4px] mx-1 hidden flex-1 border-b border-dotted border-leaf/30 md:block" />
                        <span className="ml-auto font-display text-2xl text-leaf md:ml-0">₹{it.price}</span>
                      </div>
                      <p className="mt-2 max-w-md text-ink/60">{it.desc}</p>
                    </motion.li>
                  ))}
                </ul>
                <p className="mt-8 text-xs leading-relaxed text-ink/45">
                  Prices shown are indicative and may differ at the counter. Please ask the team about today's availability.
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Section>

      {/* Everyday favourites */}
      <Section tone="leaf" className="overflow-hidden">
        <div className="mx-auto grid max-w-[1300px] items-center gap-14 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-3 text-gold-soft">
              <span className="inline-block h-px w-8 bg-current opacity-60" />
              Ettarra favourites
            </p>
            <SplitWords
              text="Coffee & *comfort.*"
              emClass="italic text-gold-soft"
              className="font-display text-[clamp(4rem,12vw,10rem)] leading-[0.9]"
            />
            <Reveal delay={0.3}>
              <p className="mt-8 max-w-md text-lg text-butter/75">
                Pair a South Indian filter kaapi with baked vada pav, a croissant or a creamy fusion frappe.
              </p>
              <div className="mt-10">
                <Btn to="/visit" variant="cream">
                  Plan a visit
                </Btn>
              </div>
            </Reveal>
          </div>
          <Reveal y={60}>
            <div className="relative mx-auto max-w-[460px]">
              <div className="absolute -inset-3 rounded-[2.5rem] border border-gold-soft/30" />
              <img src={IMG.vada} alt="Ettarra vegetarian cafe food" className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
              <div className="float-y absolute -left-6 -top-6 rotate-[-10deg] rounded-full bg-blush px-6 py-5 text-center text-leaf-deep shadow-xl">
                <p className="eyebrow !text-[0.55rem]">Filter Kaapi</p>
                <p className="font-display text-3xl italic leading-none">₹190</p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <div className="bg-butter py-8 font-display text-4xl italic text-leaf md:text-6xl">
        <Marquee reverse items={["Filter Kaapi", "Coffee", "Vegetarian", "Fusion", "Frappe", "Croissant", "Banana Chips", "Repeat"]} />
      </div>
    </>
  );
}
