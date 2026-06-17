import { Link } from "wouter";
import { ArrowRight, Hand, Shield, Clock, Leaf, CreditCard } from "lucide-react";
import { useGetProductCategories } from "@workspace/api-client-react";

const HERO_BG = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=90";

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
        className="relative overflow-hidden flex items-center"
        style={{ height: "100vh", minHeight: "600px" }}
      >
        {/* Full-bleed background image — visible on ALL screen sizes */}
        <img
          src={HERO_BG}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="eager"
        />

        {/* Olive-green brand overlay — keeps the light green palette */}
        <div className="absolute inset-0 bg-[#DDE6D0]/72" />

        {/* Left-side depth gradient so text reads clearly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C2416]/30 via-transparent to-transparent" />

        {/* Bottom fade into next section */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#DDE6D0] to-transparent" />

        {/* Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20 py-20">
          <div className="max-w-2xl fade-in">

            <p className="font-sans text-[10px] font-semibold tracking-[0.38em] uppercase text-[#8B6914] mb-5">
              Handcrafted with Care
            </p>

            <h1
              className="font-serif font-bold text-[#2C2416] leading-[1.04] mb-4"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
            >
              Crafted with<br />Care.
            </h1>

            <h2
              className="font-serif text-[#8B6914] leading-tight mb-7"
              style={{ fontSize: "clamp(1.6rem, 4vw, 3.5rem)", fontStyle: "italic", fontWeight: 400 }}
            >
              Made for Elegance.
            </h2>

            <p
              className="font-sans text-[#4A3B26] leading-[1.8] mb-10 max-w-[480px]"
              style={{ fontSize: "clamp(0.875rem, 1.3vw, 1rem)" }}
            >
              Handcrafted furniture and décor that bring timeless beauty to your home — every joint, every grain, every curve considered.
            </p>

            {/* CTAs — kept on all screen sizes */}
            <div className="flex flex-wrap gap-4">
              <Link
                href="/furniture"
                className="group inline-flex items-center gap-3 bg-[#2C2416] text-[#F5F0E8] font-sans font-semibold px-7 py-4 rounded-2xl hover:bg-[#8B6914] transition-all duration-300 active:scale-[0.97] shadow-xl"
                style={{ fontSize: "0.875rem", letterSpacing: "0.02em" }}
              >
                Explore Furniture
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/decor"
                className="group inline-flex items-center gap-3 border-2 border-[#2C2416]/50 bg-[#F5F0E8]/50 backdrop-blur-sm text-[#2C2416] font-sans font-semibold px-7 py-4 rounded-2xl hover:bg-[#2C2416] hover:text-[#F5F0E8] hover:border-[#2C2416] transition-all duration-300 active:scale-[0.97]"
                style={{ fontSize: "0.875rem", letterSpacing: "0.02em" }}
              >
                Explore Decor
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Trust bar */}
            <p className="font-sans text-xs text-[#5C4A2E]/75 mt-9 flex items-center gap-2">
              <span className="w-6 h-px bg-[#8B6914]" />
              Free delivery on orders above ₹5,000 · 30-day returns
            </p>
          </div>

          {/* Floating badges — bottom-right, desktop only for neatness */}
          <div className="hidden sm:flex flex-col gap-3 absolute bottom-16 right-6 lg:right-16 xl:right-20">
            <div className="slide-in bg-[#F5F0E8]/90 backdrop-blur-sm border border-[#DDE6D0] rounded-2xl px-5 py-3.5 shadow-xl" style={{ animationDelay: "0.5s" }}>
              <p className="font-sans text-[10px] text-[#6B5A3E] uppercase tracking-widest mb-0.5">Est. Quality</p>
              <p className="font-serif text-sm font-bold text-[#2C2416]">Artisan Crafted</p>
            </div>
            <div className="slide-in bg-[#2C2416]/90 backdrop-blur-sm text-[#F5F0E8] rounded-2xl px-5 py-3.5 shadow-xl" style={{ animationDelay: "0.65s" }}>
              <p className="font-sans text-[10px] uppercase tracking-widest text-[#8B6914] mb-0.5">Avg. Rating</p>
              <p className="font-serif text-sm font-bold">4.8 ★ · 200+ Reviews</p>
            </div>
          </div>
        </div>
      </section>


      {/* ── SECTION 2 · WHY CHOOSE US ── */}
      <section className="bg-[#F5F0E8] py-28">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

          {/* Heading */}
          <div className="max-w-xl mb-20">
            <p className="font-sans text-[10px] font-semibold tracking-[0.35em] uppercase text-[#8B6914] mb-4">
              Our Promise
            </p>
            <h2
              className="font-serif font-bold text-[#2C2416] leading-[1.1]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Why Choose Us
            </h2>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#DDE6D0]/60 rounded-2xl overflow-hidden border border-[#DDE6D0]">
            {whyUs.map((item, i) => (
              <div
                key={i}
                className="bg-[#F5F0E8] p-8 flex flex-col gap-5 group hover:bg-[#DDE6D0]/40 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DDE6D0] group-hover:bg-[#F5F0E8] flex items-center justify-center transition-colors duration-300 flex-shrink-0">
                  <item.icon size={20} className="text-primary" />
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
