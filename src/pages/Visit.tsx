import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CAFE } from "../lib/data";
import { PageHero } from "../components/PageHero";
import { Btn, EASE, Eyebrow, Reveal, Section, SplitWords } from "../components/ui";
import { cn } from "../utils/cn";

const field =
  "w-full border-b border-leaf/25 bg-transparent py-3 text-lg text-ink placeholder:text-ink/30 focus:border-leaf focus:outline-none transition-colors";

export default function Visit() {
  const [sent, setSent] = useState<null | { name: string; size: string; when: string; time: string }>(null);
  const [size, setSize] = useState("4");
  const [slot, setSlot] = useState("Lunch break");

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSent({ name: String(f.get("name") || "Friend"), size, when: String(f.get("date") || "soon"), time: slot });
  };

  return (
    <>
      <PageHero
        kicker="Visit"
        hindi="आइए"
        title="Find your way"
        lead="Ground Floor, Juhu Residency Boutique Hotel, Juhu. Follow the aroma of fresh filter coffee."
      >
        <div className="flex flex-wrap gap-3">
          <Btn href={`tel:${CAFE.phone}`}>Call {CAFE.phoneDisplay}</Btn>
          <Btn href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CAFE.mapQuery)}`} variant="ghost">
            Open in Maps
          </Btn>
        </div>
      </PageHero>

      <Section tone="cream" className="!pt-16 md:!pt-24">
        <div className="mx-auto grid max-w-[1400px] gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Eyebrow className="mb-8">Address</Eyebrow>
            <Reveal>
              <address className="font-display text-3xl not-italic leading-snug text-leaf md:text-4xl">
                Ground Floor, Juhu Residency Boutique Hotel, Juhu Tara Road, Juhu, Mumbai <span className="italic text-gold">400049</span>
              </address>
            </Reveal>

            <dl className="mt-12 divide-y divide-leaf/12 border-y border-leaf/12">
              {[
                ["Call", <a key="c" href={`tel:${CAFE.phone}`} className="link-grow">{CAFE.phoneDisplay}</a>],
                ["Location", "Juhu Residency Boutique Hotel, opposite JW Marriott"],
                ["Budget", "Approximately ₹1,000 for two"],
                ["Timings", "Open 7:00 AM to 2:00 AM"],
              ].map(([k, v], i) => (
                <Reveal key={String(k)} delay={i * 0.06}>
                  <div className="flex justify-between gap-6 py-5">
                    <dt className="eyebrow text-gold">{k}</dt>
                    <dd className="text-right text-lg text-ink/80">{v}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            <Reveal>
              <div className="mt-10 rounded-[1.5rem] bg-butter p-7">
                <p className="eyebrow mb-3 text-leaf">Good to know</p>
                <p className="leading-relaxed text-ink/75">
                  Ettarra is a compact Juhu café with limited seating. Outdoor seating is available under shade, and valet parking can be arranged nearby.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-7">
            <Reveal y={60}>
              <div className="relative">
                <div className="absolute -inset-3 rounded-t-[999px] rounded-b-[2rem] border border-gold/50" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[1.5rem] bg-sage md:aspect-[5/6]">
                  <iframe
                    title="Ettarra Coffee House Juhu on Google Maps"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(CAFE.mapQuery)}&output=embed`}
                    className="absolute inset-0 h-full w-full border-0 saturate-[0.85] sepia-[0.15]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Getting here */}
      <Section tone="butter">
        <div className="mx-auto max-w-[1300px]">
          <Eyebrow className="mb-8">Getting here</Eyebrow>
          <SplitWords text="Three easy *steps.*" className="font-display text-[clamp(2.8rem,7vw,6.4rem)] leading-[0.95] text-leaf" />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              ["01", "Find Juhu Residency", "Head to Juhu Tara Road and look for Juhu Residency Boutique Hotel, opposite JW Marriott."],
              ["02", "Go to the ground floor", "Ettarra Coffee House is located at the ground floor of the hotel."],
              ["03", "Follow the aroma", "Look for South Indian coffee, warm interiors and Ettarra's coffee-house sign."],
            ].map(([n, t, d], i) => (
              <Reveal key={n} delay={i * 0.12}>
                <div className="group h-full rounded-[1.75rem] bg-paper p-8 transition-transform duration-700 hover:-translate-y-2">
                  <p className="font-display text-7xl italic text-gold/60 transition-colors duration-500 group-hover:text-gold">{n}</p>
                  <h3 className="font-display mt-6 text-3xl italic text-leaf">{t}</h3>
                  <p className="mt-3 text-ink/65">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* catch-up form */}
      <Section tone="leaf" className="overflow-hidden">
        <div className="mx-auto grid max-w-[1300px] gap-16 md:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-gold-soft">Team catch-up</p>
            <SplitWords text="Bring the *whole* team." emClass="italic text-gold-soft" className="font-display text-[clamp(2.8rem,6.5vw,6rem)] leading-[0.95]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-md text-lg text-butter/75">
                Planning an informal catch-up over coffee? Tell us roughly when and how many, and we'll prepare a ready-to-show note.
              </p>
              <p className="mt-4 max-w-md text-sm text-butter/45">
                This creates a ready-to-show note — no message is sent online. To confirm, call {CAFE.phoneDisplay}.
              </p>
            </Reveal>
          </div>

          <div className="rounded-[2rem] bg-paper p-8 text-ink md:p-10">
            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  key="form"
                  onSubmit={submit}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-8"
                >
                  <label className="block">
                    <span className="eyebrow text-gold">Your name</span>
                    <input name="name" required placeholder="e.g. Priya" className={field} />
                  </label>
                  <div>
                    <span className="eyebrow text-gold">Team size</span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {["2", "4", "6", "8", "10+"].map((n) => (
                        <button
                          type="button"
                          key={n}
                          onClick={() => setSize(n)}
                          className={cn("h-12 min-w-12 rounded-full border px-4 transition", size === n ? "border-leaf bg-leaf text-butter" : "border-leaf/25 text-leaf hover:border-leaf")}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-8 sm:grid-cols-2">
                    <label className="block">
                      <span className="eyebrow text-gold">Date</span>
                      <input name="date" type="date" required className={field} />
                    </label>
                    <div>
                      <span className="eyebrow text-gold">Part of the day</span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {["Morning coffee", "Lunch break", "Evening pour"].map((s) => (
                          <button
                            type="button"
                            key={s}
                            onClick={() => setSlot(s)}
                            className={cn("rounded-full border px-4 py-2 text-sm transition", slot === s ? "border-leaf bg-leaf text-butter" : "border-leaf/25 text-leaf hover:border-leaf")}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Btn type="submit">Create my note</Btn>
                </motion.form>
              ) : (
                <motion.div key="done" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.55, delay: 0.2 }}
                    className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-leaf text-4xl text-butter"
                  >
                    ☕
                  </motion.div>
                  <p className="font-display mt-6 text-4xl italic text-leaf">Coffee's on, {sent.name}.</p>
                  <p className="mx-auto mt-4 max-w-sm text-ink/70">
                    A table for {sent.size} · {sent.time} · {sent.when}. Show this note or call us to confirm with the team.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Btn href={`tel:${CAFE.phone}`}>Call to confirm</Btn>
                    <Btn onClick={() => setSent(null)} variant="ghost">
                      Edit
                    </Btn>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </Section>
    </>
  );
}
