import { Link } from "wouter";
import { ArrowRight, Hand, Shield, Clock, Leaf, CreditCard, Star, Truck } from "lucide-react";
import { useGetProductCategories } from "@workspace/api-client-react";

const HERO_BG = "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1600&q=90";

const whyUs = [
  {
    icon: Hand,
    title: "Handcrafted with Care",
    desc: "Every piece is shaped by skilled artisans who pour decades of tradition into each joint, curve, and finish.",
  },
  {
    icon: Shield,
    title: "Premium Quality",
    desc: "We source only the finest sustainably-grown hardwoods, natural fibres, and premium metals — built to outlast generations.",
  },
  {
    icon: Clock,
    title: "Timeless Design",
    desc: "Our pieces transcend trends. Thoughtfully proportioned and quietly confident, they feel as relevant in 30 years as today.",
  },
  {
    icon: Leaf,
    title: "Sustainable Choice",
    desc: "From responsible forestry to low-VOC finishes, every decision considers the planet as much as your home.",
  },
  {
    icon: CreditCard,
    title: "Secure Shopping",
    desc: "White-glove delivery, transparent pricing, and a 30-day return policy — because trust is part of the craft.",
  },
];

const CATEGORIES = [
  {
    name: "Sofas",
    href: "/furniture?subcategory=sofas",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=85",
    desc: "Sink into luxury",
  },
  {
    name: "Chairs",
    href: "/furniture?subcategory=chairs",
    image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=600&q=85",
    desc: "Sit in style",
  },
  {
    name: "Tables",
    href: "/furniture?subcategory=tables",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aaa4b8b7?w=600&q=85",
    desc: "Gather around",
  },
  {
    name: "Storage",
    href: "/furniture?subcategory=storage",
    image: "https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=600&q=85",
    desc: "Beautifully organised",
  },
  {
    name: "Decor",
    href: "/decor",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=85",
    desc: "Finishing touches",
  },
  {
    name: "Lighting",
    href: "/decor?subcategory=lighting",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=85",
    desc: "Set the mood",
  },
  {
    name: "Beds",
    href: "/furniture?subcategory=beds",
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?w=600&q=85",
    desc: "Rest in peace",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden">

      {/* ── SECTION 1 · HERO ── */}
      <section
        className="relative overflow-hidden flex"
        style={{ height: "75vh", minHeight: "520px" }}
      >
        {/* LEFT PANEL — 40% clean olive, text never touches image */}
        <div className="relative z-10 w-full lg:w-[40%] bg-[#DDE6D0] flex items-center flex-shrink-0">
          <div className="w-full px-6 sm:px-10 lg:px-12 xl:px-16 py-12 lg:py-0 fade-in">

            <p className="font-sans text-[10px] font-semibold tracking-[0.38em] uppercase text-[#8B6914] mb-5">
              Handcrafted with Care
            </p>

            <h1
              className="font-serif font-bold text-[#2C2416] leading-[1.04] mb-3"
              style={{ fontSize: "clamp(2.4rem, 4vw, 4.5rem)" }}
            >
              Crafted with<br />Care.
            </h1>

            <h2
              className="text-[#8B6914] leading-tight mb-6"
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.5rem, 2.6vw, 2.5rem)",
                fontWeight: 700,
              }}
            >
              Made for Elegance.
            </h2>

            <p
              className="font-sans text-[#4A3B26] leading-[1.8] mb-8"
              style={{ fontSize: "clamp(0.85rem, 1.1vw, 0.975rem)", maxWidth: "400px" }}
            >
              Handcrafted furniture and décor that bring timeless beauty to your home — every joint, every grain, every curve considered.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/furniture"
                className="group hero-btn-primary inline-flex items-center gap-2.5 font-sans font-semibold px-7 py-3.5 rounded-xl transition-all duration-300 active:scale-[0.97] shadow-md hover:shadow-lg text-[#F5F0E8]"
                style={{ fontSize: "0.875rem" }}
              >
                Explore Furniture
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/decor"
                className="group inline-flex items-center gap-2.5 border border-[#8B6914]/60 text-[#2C2416] font-sans font-semibold px-7 py-3.5 rounded-xl hover:bg-[#8B6914]/10 hover:border-[#8B6914] transition-all duration-300 active:scale-[0.97]"
                style={{ fontSize: "0.875rem" }}
              >
                Explore Decor
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — 60% vivid artisan room image, desktop only */}
        <div className="hidden lg:flex lg:w-[60%] relative flex-shrink-0 overflow-hidden">
          <img
            src={HERO_BG}
            alt="Premium handcrafted furniture showroom — CraftedAura"
            className="absolute inset-0 w-full h-full object-cover object-center"
            loading="eager"
          />
          {/* Barely-there olive tint — only 12% so image stays sharp */}
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(221,230,208,0.12)" }} />
          {/* Wider, softer fade from olive panel into image */}
          <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#DDE6D0] via-[#DDE6D0]/60 to-transparent" />
          {/* Subtle bottom fade for section transition */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#DDE6D0]/30 to-transparent" />
        </div>

        {/* Mobile bg — show image tinted behind full-width left panel */}
        <div className="absolute inset-0 lg:hidden -z-10">
          <img src={HERO_BG} className="w-full h-full object-cover" alt="" aria-hidden />
          <div className="absolute inset-0 bg-[#DDE6D0]/85" />
        </div>
      </section>

      {/* ── STATS BAR — elevated cream card, sits between hero + Why Choose Us ── */}
      <div className="relative z-10 bg-[#DDE6D0] pb-0">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="bg-[#F5F0E8] rounded-2xl shadow-xl grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 divide-x-0 lg:divide-x divide-[#DDE6D0]">
            {[
              { Icon: Star,   title: "4.9 Rating",              sub: "Trusted by 5000+ happy customers" },
              { Icon: Truck,  title: "Free Shipping",           sub: "Free delivery on all orders above ₹5,000" },
              { Icon: Leaf,   title: "Sustainable Materials",   sub: "Responsibly sourced wood and fabrics" },
              { Icon: Shield, title: "Premium Craftsmanship",   sub: "Built to last for generations with care and precision" },
            ].map(({ Icon, title, sub }) => (
              <div key={title} className="flex items-start gap-4 px-6 py-5">
                <div className="w-10 h-10 rounded-full bg-[#DDE6D0] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={16} className="text-[#8B6914]" />
                </div>
                <div>
                  <p className="font-serif text-sm font-semibold text-[#2C2416] mb-0.5">{title}</p>
                  <p className="font-sans text-[11px] text-[#6B5A3E] leading-relaxed">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>


      {/* ── SECTION 2 · WHY CHOOSE US ── */}
      <section className="bg-[#F5F0E8] py-36 lg:py-40">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

          {/* Heading */}
          <div className="max-w-2xl mb-20">
            <p className="font-sans text-[10px] font-semibold tracking-[0.38em] uppercase text-[#8B6914] mb-4">
              Our Promise
            </p>
            <h2
              className="font-serif font-bold text-[#2C2416] leading-[1.1] mb-4"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Why Choose CraftedAura
            </h2>
            <p className="font-sans text-[#6B5A3E] leading-relaxed" style={{ fontSize: "clamp(0.9rem, 1.2vw, 1.05rem)" }}>
              Luxury furniture and décor handcrafted to stand the test of time.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#DDE6D0]/60 rounded-2xl overflow-hidden border border-[#DDE6D0]">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className="bg-[#F5F0E8] p-8 flex flex-col gap-5 group cursor-default
                           shadow-sm hover:shadow-lg
                           transition-all duration-300 hover:-translate-y-[6px]
                           hover:bg-[#DDE6D0]/40 hover:z-10 relative"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DDE6D0] group-hover:bg-[#8B6914]/15 flex items-center justify-center transition-all duration-300 flex-shrink-0">
                  <item.icon
                    size={20}
                    className="text-[#8B6914] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#2C2416] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-[#6B5A3E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-auto pt-4 border-t border-[#DDE6D0]/60">
                  <span className="font-sans text-[10px] font-semibold tracking-widest text-[#8B6914] uppercase">
                    0{i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ── SECTION 3 · FEATURED CATEGORIES ── */}
      <section className="bg-[#DDE6D0] py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

          {/* Heading */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-16">
            <div>
              <p className="font-sans text-[10px] font-semibold tracking-[0.35em] uppercase text-[#8B6914] mb-4">
                Collections
              </p>
              <h2
                className="font-serif font-bold text-[#2C2416] leading-[1.1]"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Featured Categories
              </h2>
            </div>
            <Link
              href="/furniture"
              className="group font-sans text-sm font-medium text-[#2C2416] flex items-center gap-2 hover:text-primary transition-colors duration-200 self-start sm:self-end"
            >
              View all collections
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Category grid — asymmetric 7-card layout */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            {/* LARGE CARD — Sofas (spans 2 cols, 2 rows on md+) */}
            <Link href={CATEGORIES[0].href} className="group md:col-span-2 md:row-span-2">
              <div className="relative overflow-hidden rounded-3xl h-64 md:h-full min-h-[18rem] cursor-pointer product-card">
                <img
                  src={CATEGORIES[0].image}
                  alt={CATEGORIES[0].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C2416]/70 via-[#2C2416]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-7">
                  <p className="font-sans text-xs text-[#DDE6D0]/70 uppercase tracking-widest mb-1">{CATEGORIES[0].desc}</p>
                  <h3 className="font-serif text-3xl font-bold text-white">{CATEGORIES[0].name}</h3>
                  <div className="mt-3 inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white font-sans text-xs px-3 py-1.5 rounded-full border border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Shop Now <ArrowRight size={11} />
                  </div>
                </div>
              </div>
            </Link>

            {/* MEDIUM CARDS — Chairs, Tables, Storage */}
            {CATEGORIES.slice(1, 4).map((cat) => (
              <Link key={cat.name} href={cat.href} className="group">
                <div className="relative overflow-hidden rounded-2xl h-40 md:h-auto md:aspect-square cursor-pointer product-card">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C2416]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 md:p-5">
                    <p className="font-sans text-[10px] text-white/60 uppercase tracking-widest mb-0.5 hidden md:block">{cat.desc}</p>
                    <h3 className="font-serif text-xl font-bold text-white">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            ))}

            {/* SMALL CARDS — Decor, Lighting, Beds */}
            {CATEGORIES.slice(4).map((cat) => (
              <Link key={cat.name} href={cat.href} className="group">
                <div className="relative overflow-hidden rounded-2xl h-36 md:h-40 cursor-pointer product-card">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2C2416]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4">
                    <h3 className="font-serif text-lg font-bold text-white">{cat.name}</h3>
                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>


      {/* ── CLOSING STRIP ── */}
      <section className="bg-[#2C2416] py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div>
              <h3
                className="font-serif font-bold text-[#F5F0E8] leading-tight mb-3"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)" }}
              >
                Ready to elevate your space?
              </h3>
              <p className="font-sans text-sm text-[#F5F0E8]/50">
                Browse our full collection — furniture and décor crafted for the discerning home.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/furniture"
                className="inline-flex items-center gap-2 bg-[#8B6914] text-white font-sans font-medium px-7 py-3.5 rounded-xl hover:bg-[#8B6914]/80 transition-all duration-200 active:scale-95"
                style={{ fontSize: "0.875rem" }}
              >
                Browse Furniture <ArrowRight size={15} />
              </Link>
              <Link
                href="/decor"
                className="inline-flex items-center gap-2 border border-[#F5F0E8]/20 text-[#F5F0E8] font-sans font-medium px-7 py-3.5 rounded-xl hover:bg-[#F5F0E8]/10 transition-all duration-200 active:scale-95"
                style={{ fontSize: "0.875rem" }}
              >
                Browse Decor <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
