import { ETTARA_IMG } from "../ettaraImages";
import { ParallaxImg, Reveal } from "../components/ui";

const menu = [
  ["South Indian Filter Kaapi", "The signature pour — bold, aromatic and unapologetically South Indian.", "₹190", ETTARA_IMG.coffeeFood],
  ["Kaappicino", "A modern coffee-house take on the filter coffee ritual.", "₹295", ETTARA_IMG.menu],
  ["Vietnamese Frappe", "Cold, creamy and built for long Juhu afternoons.", "₹395", ETTARA_IMG.coffeeFood],
  ["Baked Vada Pav", "An Ettarra classic, served with a little Mumbai soul.", "₹220", ETTARA_IMG.hero],
  ["Mushroom Croissant", "Flaky, savoury and made for a second coffee.", "₹295", ETTARA_IMG.menu],
  ["Madagascar Hot Chocolate", "Rich, balanced and creamy to the last sip.", "₹295", ETTARA_IMG.coffeeFood],
];

function EttaraHeader() {
  return <header className="ettara-header">
    <a href="#ettara-top" className="ettara-mark"><img src={ETTARA_IMG.logo} alt="Ettarra Coffee House" /></a>
    <nav><a href="#story">The idea</a><a href="#menu">Menu</a><a href="#space">The space</a><a href="#visit">Visit us</a></nav>
    <a className="ettara-order" href="https://ettarracoffee.in/menu" target="_blank" rel="noreferrer">Order online ↗</a>
  </header>;
}

export default function Ettara() {
  return <div className="ettara-theme" id="ettara-top">
    <EttaraHeader />
    <main>
      <section className="ettara-hero">
        <div className="ettara-hero-copy">
          <p className="ettara-kicker">Juhu · Mumbai · Since 2023</p>
          <h1>Coffee,<br /><em>reimagined.</em></h1>
          <p className="ettara-lead">A South Indian coffee house with a modern, Western lens. Come for the kaapi, stay for the conversations.</p>
          <a className="ettara-button" href="#menu">Explore the menu <span>↗</span></a>
        </div>
        <div className="ettara-hero-visual">
          <div className="ettara-frame"><img src={ETTARA_IMG.hero} alt="Ettarra Coffee House in Juhu" /></div>
          <div className="ettara-stamp">KAAPI<br /><i>with a<br />point of view</i></div>
        </div>
        <div className="ettara-hero-foot"><span>148 B · Juhu Residency Boutique Hotel</span><span>Scroll to wander ↓</span></div>
      </section>

      <div className="ettara-marquee"><div>FILTER KAAPI <i>✦</i> MODERN SOUTH INDIAN <i>✦</i> JALDI NAHI <i>✦</i> COFFEE HOUSE <i>✦</i></div></div>

      <section className="ettara-story" id="story">
        <div className="ettara-section-label">01 / The idea</div>
        <div>
          <h2>For us, coffee is more than a beverage.</h2>
          <p>Ettarra is a little meeting point between the familiar and the unexpected. We take the filter coffee we grew up with and give it room to travel — into frappes, cappuccinos, tonics and long, unhurried afternoons.</p>
          <p>For the Ettarra siblings, An’na and Tam’ma, every cup is an invitation to find your people, pull up a chair and make a little time.</p>
          <a className="ettara-text-link" href="#space">See the space <span>↗</span></a>
        </div>
      </section>

      <section className="ettara-menu" id="menu">
        <div className="ettara-menu-head"><div><div className="ettara-section-label">02 / From the counter</div><h2>Good things<br /><em>to order.</em></h2></div><p>Vegetarian, generous and inspired by South Indian flavours. Served with complimentary banana chips.</p></div>
        <div className="ettara-menu-grid">{menu.map(([name, desc, price, image], i) => <Reveal key={name} delay={i * .06}><article className="ettara-card"><div className="ettara-card-image"><img src={image} alt={name} /><span>0{i + 1}</span></div><div className="ettara-card-copy"><h3>{name}</h3><p>{desc}</p><strong>{price}</strong></div></article></Reveal>)}</div>
        <a className="ettara-button ettara-button-dark" href="https://ettarracoffee.in/menu" target="_blank" rel="noreferrer">View full menu <span>↗</span></a>
      </section>

      <section className="ettara-space" id="space">
        <div className="ettara-space-image"><ParallaxImg src={ETTARA_IMG.sign} alt="Ettarra Coffee House sign" className="h-full min-h-[500px]" amount={8} /></div>
        <div className="ettara-space-copy"><div className="ettara-section-label">03 / The space</div><h2>Small space.<br /><em>Big warmth.</em></h2><p>Compact, calm and work-friendly, our Juhu corner is made for solo coffees, easy catch-ups and the kind of conversations that need one more cup.</p><div className="ettara-facts"><span><b>7 AM — 2 AM</b><small>Every day</small></span><span><b>Vegetarian</b><small>Always</small></span><span><b>Juhu</b><small>Opp. JW Marriott</small></span></div></div>
      </section>

      <section className="ettara-quote"><p className="ettara-section-label">A little reminder</p><h2>“Proof that your circle<br /><em>matters. Even on a plate.</em>”</h2><div className="ettara-quote-line" /></section>

      <section className="ettara-visit" id="visit">
        <div className="ettara-visit-video"><video autoPlay muted loop playsInline poster={ETTARA_IMG.hero}><source src={ETTARA_IMG.reel} type="video/mp4" /></video></div>
        <div className="ettara-visit-copy"><div className="ettara-section-label">04 / Find us</div><h2>See you<br /><em>at the corner.</em></h2><address>Ground Floor, Juhu Residency Boutique Hotel<br />Juhu Tara Road, Juhu, Mumbai 400049</address><div className="ettara-visit-actions"><a className="ettara-button" href="https://maps.google.com/?q=Ettarra+Coffee+House+Juhu" target="_blank" rel="noreferrer">Get directions <span>↗</span></a><a className="ettara-phone" href="tel:+918655805815">+91 86558 05815</a></div></div>
      </section>
    </main>
    <footer className="ettara-footer"><div><img src={ETTARA_IMG.logo} alt="Ettarra Coffee House" className="ettara-footer-logo h-auto w-full object-contain" /><p>Filter coffee, through a modern lens.</p></div><div><p className="ettara-footer-label">Follow the aroma</p><a href="https://instagram.com/ettarracoffee" target="_blank" rel="noreferrer">Instagram ↗</a></div><div><p className="ettara-footer-label">Made for</p><p>Long conversations<br />and one more cup.</p></div></footer>
  </div>;
}
