import { Link } from "wouter";
import { ArrowRight, Shield, Leaf, Clock, CreditCard, Hand } from "lucide-react";
import { useGetFeaturedProducts, useGetProductCategories, useGetStoreSummary } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";
import heroImg from "@assets/ChatGPT_Image_Jun_18,_2026,_03_37_48_AM_1781734080968.png";

const features = [
  { icon: Hand, title: "Handcrafted with Care", desc: "Each piece is thoughtfully crafted by skilled artisans." },
  { icon: Shield, title: "Premium Quality", desc: "Made from the finest materials for lasting durability." },
  { icon: Clock, title: "Timeless Design", desc: "Elegant designs that never go out of style." },
  { icon: Leaf, title: "Sustainable Choice", desc: "Eco-friendly materials for a better tomorrow." },
  { icon: CreditCard, title: "Secure Shopping", desc: "Safe payments and secure deliveries." },
];

const categoryIcons: Record<string, string> = {
  furniture: "🛋",
  decor: "🏺",
  sofas: "🛋",
  chairs: "🪑",
  tables: "🪞",
  lighting: "💡",
  beds: "🛏",
};

export default function HomePage() {
  const { data: featured = [] } = useGetFeaturedProducts();
  const { data: categories = [] } = useGetProductCategories();
  const { data: summary } = useGetStoreSummary();

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#DDE6D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[85vh] py-12">
            <div className="fade-in">
              <p className="font-sans text-xs text-[#8B6914] tracking-[0.25em] uppercase mb-4 font-medium">Handcrafted With Care</p>
              <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold text-[#2C2416] leading-tight mb-3">
                Crafted with<br />Care.
              </h1>
              <h2 className="font-serif text-4xl lg:text-5xl text-[#8B6914] italic mb-6" style={{ fontStyle: "italic" }}>
                Made for Elegance.
              </h2>
              <p className="font-sans text-base text-[#6B5A3E] mb-10 max-w-sm leading-relaxed">
                Handcrafted furniture and décor that bring timeless beauty to your home.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/furniture" className="inline-flex items-center gap-2 bg-primary text-white font-sans font-medium px-7 py-3.5 rounded-xl hover:bg-primary/90 transition-all duration-200 active:scale-95 shadow-md">
                  Explore Furniture <ArrowRight size={16} />
                </Link>
                <Link href="/decor" className="inline-flex items-center gap-2 border-2 border-[#2C2416] text-[#2C2416] font-sans font-medium px-7 py-3.5 rounded-xl hover:bg-[#2C2416] hover:text-white transition-all duration-200">
                  Explore Decor <ArrowRight size={16} />
                </Link>
              </div>
            </div>
            <div className="relative fade-in lg:block">
              <img src={heroImg} alt="CraftedAura luxury furniture" className="w-full h-auto rounded-3xl shadow-2xl object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Features bar */}
      <section className="bg-[#F5F0E8] py-10 border-y border-[#DDE6D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {features.map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-10 h-10 bg-[#DDE6D0] rounded-xl flex items-center justify-center mb-3">
                  <f.icon size={18} className="text-primary" />
                </div>
                <h4 className="font-sans text-sm font-semibold text-[#2C2416] mb-1">{f.title}</h4>
                <p className="font-sans text-xs text-[#6B5A3E] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-[#DDE6D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-4xl font-bold text-[#2C2416]">Shop by Category</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((cat) => (
              <Link key={cat.name} href={cat.name === "furniture" || cat.name === "decor" ? `/${cat.name}` : `/furniture?category=${cat.name}`}>
                <div className="flex flex-col items-center gap-3 group cursor-pointer">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-[#F5F0E8] shadow-sm group-hover:shadow-md transition-all duration-300 group-hover:-translate-y-1">
                    <img src={cat.imageUrl} alt={cat.name} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
                  </div>
                  <span className="font-sans text-xs font-medium text-[#2C2416] capitalize text-center">{cat.name}</span>
                </div>
              </Link>
            ))}
            <Link href="/furniture">
              <div className="flex flex-col items-center gap-3 group cursor-pointer">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#2C2416] flex items-center justify-center shadow-sm group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300">
                  <div className="grid grid-cols-2 gap-1 p-3">
                    {[0,1,2,3].map(i => <div key={i} className="w-2 h-2 bg-[#F5F0E8]/60 rounded-sm" />)}
                  </div>
                </div>
                <span className="font-sans text-xs font-medium text-[#2C2416] text-center">All Collection</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="py-20 bg-[#F5F0E8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="font-sans text-xs text-[#8B6914] tracking-widest uppercase mb-2">Curated Selection</p>
                <h2 className="font-serif text-4xl font-bold text-[#2C2416]">Featured Products</h2>
              </div>
              <Link href="/furniture" className="font-sans text-sm font-medium text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featured.slice(0, 8).map((product, i) => (
                <div key={product.id} className="fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {summary?.testimonials && summary.testimonials.length > 0 && (
        <section className="py-20 bg-[#DDE6D0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="font-sans text-xs text-[#8B6914] tracking-widest uppercase mb-2">What Our Customers Say</p>
              <h2 className="font-serif text-4xl font-bold text-[#2C2416]">Stories of Craftsmanship</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {summary.testimonials.slice(0, 3).map((t, i) => (
                <div key={i} className="bg-[#F5F0E8] rounded-2xl p-7 shadow-sm hover:shadow-md transition-all duration-300 fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="flex items-center gap-1 mb-4">
                    {[1,2,3,4,5].map(s => <span key={s} className={`text-sm ${s <= t.rating ? "text-primary" : "text-[#DDE6D0]"}`}>★</span>)}
                  </div>
                  <p className="font-sans text-sm text-[#2C2416] leading-relaxed mb-6 italic">"{t.comment}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="font-sans text-sm font-semibold text-primary">{t.avatar}</span>
                    </div>
                    <div>
                      <p className="font-sans text-sm font-semibold text-[#2C2416]">{t.name}</p>
                      <p className="font-sans text-xs text-[#6B5A3E]">{t.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Stats */}
      <section className="py-16 bg-[#2C2416]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { val: `${summary?.totalProducts ?? 50}+`, label: "Handcrafted Pieces" },
              { val: `${summary?.totalCategories ?? 8}`, label: "Product Categories" },
              { val: `${summary?.avgRating ?? 4.8}★`, label: "Average Rating" },
              { val: "10K+", label: "Happy Customers" },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="font-serif text-4xl font-bold text-[#8B6914] mb-2">{stat.val}</div>
                <div className="font-sans text-sm text-[#F5F0E8]/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
