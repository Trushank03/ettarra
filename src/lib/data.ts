import { IMG } from "../images";

export const CAFE = {
  name: "Ettarra Coffee House",
  place: "Juhu",
  address: "#148 B, Ground Floor, Juhu Residency Boutique Hotel, Juhu Tara Road, Juhu, Mumbai, Maharashtra 400049",
  phone: "+918655805815",
  phoneDisplay: "+91 86558 05815",
  mapQuery: "Ettarra Coffee House Juhu",
};

export const PAGES = [
  { to: "/", label: "Home", sub: "Welcome" },
  { to: "/menu", label: "Menu", sub: "From the counter" },
  { to: "/chai-studio", label: "Coffee Bar", sub: "Make it yours" },
  { to: "/the-cafe", label: "The Café", sub: "Our little corner" },
  { to: "/reviews", label: "Kind Words", sub: "What Juhu says" },
  { to: "/visit", label: "Visit", sub: "Find your way" },
];

export type MenuItem = { name: string; desc: string; price: number; tag?: string };
export type MenuCategory = { id: string; title: string; hindi: string; blurb: string; image: string; items: MenuItem[] };

export const MENU: MenuCategory[] = [
  {
    id: "coffee",
    title: "Filter Coffee",
    hindi: "काफी",
    blurb: "South Indian filter kaapi, crafted to capture aromatic notes in every pour.",
    image: IMG.pour,
    items: [
      { name: "South Indian Filter Kaapi", desc: "Authentic beans from South India, bold, aromatic and frothy.", price: 190, tag: "Signature" },
      { name: "Kaappicino", desc: "A modern cappuccino inspired by Ettarra's filter-coffee ritual.", price: 295, tag: "Bestseller" },
      { name: "Espresso", desc: "A compact, intense cup with a warm, lingering finish.", price: 180 },
      { name: "Hazelnut Frappe", desc: "Cold, creamy and nutty — made for unhurried Juhu afternoons.", price: 395 },
      { name: "Vietnamese Frappe", desc: "Dark coffee, condensed milk and plenty of ice.", price: 395, tag: "Popular" },
      { name: "Madagascar Hot Chocolate", desc: "Rich, balanced chocolate with a creamy finish.", price: 295 },
    ],
  },
  {
    id: "bites",
    title: "South Indian Bites",
    hindi: "नाश्ता",
    blurb: "Indian-fusion snacks inspired by familiar flavours and served with a little surprise.",
    image: IMG.vada,
    items: [
      { name: "Baked Vada Pav", desc: "Mumbai soul with Ettarra's baked, South Indian-inspired twist.", price: 220, tag: "Classic" },
      { name: "Mushroom Croissant", desc: "Flaky pastry, savoury mushroom and a second-cup kind of filling.", price: 295 },
      { name: "Firecracker Croissant", desc: "A crisp, spiced croissant with plenty of personality.", price: 295, tag: "Spicy" },
      { name: "Vegetarian Toastie", desc: "Toasted, melty and balanced with South Indian flavours.", price: 220 },
      { name: "Banana Chips", desc: "Spicy, complimentary crunch served alongside the meal.", price: 0, tag: "Complimentary" },
    ],
  },
  {
    id: "meals",
    title: "Cafe Plates",
    hindi: "खाना",
    blurb: "Generous, vegetarian plates for easy catch-ups and long conversations.",
    image: IMG.paratha,
    items: [
      { name: "South Indian Brunch Plate", desc: "A warm selection of Ettarra favourites for a relaxed start.", price: 395, tag: "Brunch" },
      { name: "Vegetarian Croissant Plate", desc: "Flaky pastry, café sides and freshly brewed coffee.", price: 395 },
      { name: "Filter Coffee Float", desc: "A playful coffee-dessert pairing made for sharing.", price: 295 },
    ],
  },
  {
    id: "cool",
    title: "Coolers & More",
    hindi: "ठंडा",
    blurb: "Chilled coffee and refreshing pours for warm Mumbai afternoons.",
    image: IMG.hero,
    items: [
      { name: "Vietnamese Frappe", desc: "Creamy, cold and deeply comforting.", price: 395 },
      { name: "Cold Coffee", desc: "Smooth, chilled and made for the afternoon lull.", price: 245 },
      { name: "Espresso Tonic", desc: "Bright, bitter and sparkling with a clean finish.", price: 295 },
      { name: "Nariyal Ice Cream Frappe", desc: "A tropical coconut twist with Ettarra's South Indian soul.", price: 395, tag: "Fusion" },
    ],
  },
  {
    id: "sweet",
    title: "Desserts",
    hindi: "मीठा",
    blurb: "Small, sweet endings for conversations that deserve one more cup.",
    image: IMG.bun,
    items: [
      { name: "Coconut Ice Cream", desc: "Cool, fragrant and lightly sweet.", price: 220 },
      { name: "Coffee Cake Slice", desc: "Soft cake with a generous coffee-house aroma.", price: 245 },
      { name: "Chocolate Fudge", desc: "Dense chocolate indulgence for a slow finish.", price: 245 },
    ],
  },
];

export type Review = { name: string; meta: string; when: string; text: string; tags: string[]; rating: number; response?: string };

export const REVIEWS: Review[] = [
  { name: "Sreeja R.", meta: "Local Guide", when: "Recently", rating: 5, tags: ["Coffee", "Vibe"], text: "The filter kaapi is comforting and full of character. The space is small, but the warmth and thoughtful service make it memorable." },
  { name: "Arjun Mehta", meta: "Food enthusiast", when: "Recently", rating: 5, tags: ["Food", "Coffee"], text: "A beautiful modern take on South Indian coffee. The Kaappicino and baked vada pav made a perfect Juhu afternoon." },
  { name: "Priya Shah", meta: "Local Guide", when: "A while ago", rating: 5, tags: ["Ambience", "Vegetarian"], text: "Cozy, calm and work-friendly. Staff are warm, and the complimentary banana chips are a lovely touch." },
  { name: "Mihir K.", meta: "Verified guest", when: "Recently", rating: 5, tags: ["Service", "Coffee"], text: "Loved the kaapi and the relaxed pace. Arriving off-peak is a good idea because seating is limited." },
];
