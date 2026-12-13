import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useMotionValueEvent } from "motion/react";
import { PAGES, CAFE } from "../lib/data";
import { cn } from "../utils/cn";
import { Btn, EASE, Marquee, TLink } from "./ui";
import { IMG } from "../images";

export function Nav() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setSolid(v > 40);
    setHidden(v > 240 && v > prev);
  });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.dataset.nav = hidden && !open ? "hidden" : "shown";
  }, [hidden, open]);

  const links = PAGES.slice(1);

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-colors duration-700",
          solid ? "bg-cream/80 backdrop-blur-xl shadow-[0_1px_0_rgba(33,28,25,0.08)]" : "bg-transparent"
        )}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-4 md:px-12 md:py-5">
          <TLink to="/" className="group flex items-center gap-3">
            <img src={IMG.darkHeaderLogo} alt="Ettarra Coffee House" className="h-10 w-auto max-w-[210px] object-contain md:h-12 md:max-w-[240px]" />
          </TLink>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <TLink key={l.to} to={l.to} className={cn("link-grow text-sm tracking-wide text-leaf", pathname === l.to && "active")}>{l.label}</TLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a href={`tel:${CAFE.phone}`} className="hidden rounded-full border border-leaf/25 px-5 py-2.5 text-sm text-leaf transition hover:bg-leaf hover:text-butter md:block">{CAFE.phoneDisplay}</a>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" aria-expanded={open} className="relative z-[80] flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full bg-leaf lg:hidden">
              <span className={cn("h-px w-5 bg-butter transition-transform duration-500", open && "translate-y-[3.5px] rotate-45")} />
              <span className={cn("h-px w-5 bg-butter transition-transform duration-500", open && "-translate-y-[3.5px] -rotate-45")} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[65] flex flex-col justify-center bg-leaf px-8 text-butter lg:hidden" initial={{ clipPath: "circle(0% at 90% 6%)" }} animate={{ clipPath: "circle(150% at 90% 6%)" }} exit={{ clipPath: "circle(0% at 90% 6%)" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}>
            <ul className="space-y-2">
              {PAGES.map((p, i) => (
                <motion.li key={p.to} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0, transition: { delay: 0.35 + i * 0.07, duration: 0.8, ease: EASE } }} exit={{ opacity: 0 }}>
                  <TLink to={p.to} className="flex items-baseline gap-4 py-1" onClick={() => setOpen(false)}>
                    <span className="eyebrow w-6 text-gold-soft/70">0{i + 1}</span>
                    <span className={cn("font-display text-5xl italic", pathname === p.to && "text-gold-soft")}>{p.label}</span>
                  </TLink>
                </motion.li>
              ))}
            </ul>
            <a href={`tel:${CAFE.phone}`} className="mt-12 text-lg text-gold-soft">{CAFE.phoneDisplay}</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-leaf-deep text-butter">
      <div className="border-b border-butter/10 py-6 font-display text-3xl italic text-butter/70 md:text-5xl">
        <Marquee slow items={["Filter kaapi + conversation", "South Indian at heart", "Modern in spirit", "Juhu, one cup at a time", "Vegetarian favourites", "Pull up a chair"]} />
      </div>

      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 pb-12 pt-20 md:grid-cols-12 md:px-12">
        <div className="md:col-span-5">
          <img src={IMG.logo} alt="Ettarra Coffee House" className="h-auto w-full max-w-[260px] object-contain" />
          <p className="mt-6 max-w-sm text-butter/70">A South Indian coffee house in Juhu, where filter kaapi meets a modern, Western lens.</p>
          <div className="mt-8"><Btn to="/chai-studio" variant="cream">Explore the coffee bar</Btn></div>
        </div>

        <div className="md:col-span-3">
          <p className="eyebrow mb-5 text-gold-soft">Explore</p>
          <ul className="space-y-3">{PAGES.map((p) => <li key={p.to}><TLink to={p.to} className="link-grow text-lg text-butter/90">{p.label}</TLink></li>)}</ul>
        </div>

        <div className="md:col-span-4">
          <p className="eyebrow mb-5 text-gold-soft">Find us</p>
          <address className="text-lg not-italic leading-relaxed text-butter/90">{CAFE.address}</address>
          <a href={`tel:${CAFE.phone}`} className="link-grow mt-5 inline-block text-2xl font-display italic text-gold-soft">{CAFE.phoneDisplay}</a>
          <p className="mt-6 text-sm leading-relaxed text-butter/55">Open from 7:00 AM to 2:00 AM. Valet parking is available nearby; seating is limited during peak hours.</p>
        </div>
      </div>
    </footer>
  );
}
