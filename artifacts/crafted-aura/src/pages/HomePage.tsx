import { Link } from "wouter";
import { ArrowRight, Hand, Shield, Clock, Leaf, CreditCard, Star, Truck } from "lucide-react";
import { useGetProductCategories } from "@workspace/api-client-react";
import { Users, MapPin, HandHeart, Award } from "lucide-react";
const HERO_BG = "/hero-room.png";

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
        style={{ height: "88.5vh", minHeight: "560px" }}
      >
        {/* LEFT PANEL — 40% warm ivory cream, matches room wall tone exactly */}
        <div
          className="relative z-10 w-full lg:w-[40%] flex items-center flex-shrink-0"
          style={{ backgroundColor: "#EDE9DF" }}
        >
          <div className="w-full px-6 sm:px-10 lg:px-10 xl:px-14 py-12 lg:py-0 fade-in">

            <p className="font-sans text-[10px] font-semibold tracking-[0.38em] uppercase text-[#8B6914] mb-5">
              Handcrafted with Care
            </p>

            <h1
              className="font-serif font-bold text-[#2C2416] leading-[1.04] mb-3"
              style={{ fontSize: "clamp(2.4rem, 3.8vw, 4.4rem)" }}
            >
              Crafted with<br />Care.
            </h1>

            <h2
              className="text-[#A9772B] leading-tight mb-6"
              style={{
                fontFamily: "'Dancing Script', cursive",
                fontSize: "clamp(1.5rem, 2.4vw, 2.4rem)",
                fontWeight: 700,
              }}
            >
              Made for Elegance.
            </h2>

            <p
              className="font-sans text-[#5A4A35] leading-[1.85] mb-8"
              style={{ fontSize: "clamp(0.83rem, 1.05vw, 0.95rem)", maxWidth: "380px" }}
            >
              Handcrafted furniture and décor that bring timeless beauty to your home — every joint, every grain, every curve considered.
            </p>

            {/* Horizontal buttons — side by side */}
            <div className="flex flex-row flex-wrap gap-3">
              <Link
                href="/furniture"
                className="group hero-btn-primary inline-flex items-center gap-2 font-sans font-semibold px-6 py-3 rounded-xl transition-all duration-300 active:scale-[0.97] shadow-md hover:shadow-lg hover:-translate-y-px text-[#F5F0E8]"
                style={{ fontSize: "0.84rem" }}
              >
                Explore Furniture
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <Link
                href="/decor"
                className="group inline-flex items-center gap-2 border border-[#8B6914]/50 text-[#2C2416] font-sans font-semibold px-6 py-3 rounded-xl hover:bg-[#8B6914]/8 hover:border-[#8B6914] transition-all duration-300 active:scale-[0.97] hover:-translate-y-px"
                style={{ fontSize: "0.84rem" }}
              >
                Explore Decor
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL — 60% artisan room, full height, show more floor */}
        <div className="hidden lg:flex lg:w-[60%] relative flex-shrink-0 overflow-hidden">
          <img
            src={HERO_BG}
            alt="Premium handcrafted furniture showroom — CraftedAura"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ objectPosition: "center 25%" }}
            loading="eager"
          />
          {/* Wide, very soft feather — panel color bleeds into the photo wall */}
          <div
            className="absolute inset-y-0 left-0"
            style={{
              width: "45%",
              background: "linear-gradient(to right, #EDE9DF 0%, rgba(237,233,223,0.7) 30%, rgba(237,233,223,0.3) 65%, transparent 100%)",
            }}
          />
          {/* Stronger bottom fade so floating trust bar sits cleanly over image */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: "30%",
              background: "linear-gradient(to top, rgba(237,233,223,0.55) 0%, rgba(237,233,223,0.2) 50%, transparent 100%)",
            }}
          />
        </div>

        {/* Mobile bg — room image softly behind full-width ivory panel */}
        <div className="absolute inset-0 lg:hidden -z-10">
          <img src={HERO_BG} className="w-full h-full object-cover" style={{ objectPosition: "center 25%" }} alt="" aria-hidden />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(237,233,223,0.88)" }} />
        </div>

      </section>
     <section className="bg-gradient-to-b from-[#DDE6D0] via-[#E5EBD9] to-[#F5F0E8] py-6">
  <div className="max-w-7xl mx-auto px-6 lg:px-16">

    <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#8B6914]/20 mt-3">

      {/* Customers */}
      <div className="text-center px-6">
        <Users
          className="mx-auto mb-2 text-[#8B6914]"
          size={26}
        />

        <h3 className="font-serif text-3xl font-bold text-[#2C2416]">
          5000+
        </h3>

        <p className="text-sm text-[#6B5A3E]">
          Happy Customers
        </p>

        <p className="text-xs text-[#8B6914] mt-2 font-medium">
          ★ 4.9 Customer Rating
        </p>
      </div>

      {/* Cities */}
      <div className="text-center px-6">
        <MapPin
          className="mx-auto mb-2 text-[#8B6914]"
          size={26}
        />

        <h3 className="font-serif text-3xl font-bold text-[#2C2416]">
          50+
        </h3>

        <p className="text-sm text-[#6B5A3E]">
          Cities Delivered
        </p>

        <p className="text-xs text-[#8B6914] mt-2 font-medium">
          Free Delivery Above ₹5,000
        </p>
      </div>

      {/* Artisans */}
      <div className="text-center px-6">
        <HandHeart
          className="mx-auto mb-2 text-[#8B6914]"
          size={26}
        />

        <h3 className="font-serif text-3xl font-bold text-[#2C2416]">
          100+
        </h3>

        <p className="text-sm text-[#6B5A3E]">
          Skilled Artisans
        </p>

        <p className="text-xs text-[#8B6914] mt-2 font-medium">
          Sustainably Crafted
        </p>
      </div>

      {/* Experience */}
      <div className="text-center px-6">
        <Award
          className="mx-auto mb-2 text-[#8B6914]"
          size={26}
        />

        <h3 className="font-serif text-3xl font-bold text-[#2C2416]">
          10+ Years
        </h3>

        <p className="text-sm text-[#6B5A3E]">
          Timeless Craftsmanship
        </p>

        <p className="text-xs text-[#8B6914] mt-2 font-medium">
          Premium Quality Guaranteed
        </p>
      </div>

    </div>

  </div>
</section>
<div className="flex items-center justify-center py-10">
  <div className="w-64 h-px bg-[#B08A3C]/35"></div>

  <span className="px-6 text-[11px] tracking-[0.45em] uppercase text-[#8B6914]">
    Crafted Aura
  </span>

  <div className="w-64 h-px bg-[#B08A3C]/35"></div>
</div>

      {/* ── SECTION 2 · WHY CHOOSE US ── */}
      <section className="bg-[#F5F0E8] py-16 lg:py-18">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 xl:px-20">

          {/* Heading */}
        <div className="max-w-3xl mb-16">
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 bg-[#DDE6D0]/60 rounded-2xl overflow-hidden border border-[#DDE6D0]">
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
