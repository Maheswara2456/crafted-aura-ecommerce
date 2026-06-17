import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#2C2416] text-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3 className="font-serif text-2xl font-bold text-[#F5F0E8]">CraftedAura</h3>
              <p className="text-xs font-sans text-[#8B6914] tracking-[0.2em] uppercase mt-0.5">Handcrafted. Premium. Timeless.</p>
            </div>
            <p className="font-sans text-sm text-[#F5F0E8]/70 leading-relaxed">
              We create heirloom-quality furniture and décor pieces crafted by skilled artisans using sustainably sourced materials.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F5F0E8] mb-4">Collections</h4>
            <ul className="space-y-2">
              {["Furniture", "Decor", "Sofas", "Chairs", "Tables", "Lighting"].map(item => (
                <li key={item}>
                  <Link href={item === "Furniture" || item === "Decor" ? `/${item.toLowerCase()}` : `/furniture?category=${item.toLowerCase()}`}
                    className="font-sans text-sm text-[#F5F0E8]/60 hover:text-[#8B6914] transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F5F0E8] mb-4">Company</h4>
            <ul className="space-y-2">
              {["About Us", "Our Story", "Artisans", "Sustainability", "Press"].map(item => (
                <li key={item}>
                  <a href="#" className="font-sans text-sm text-[#F5F0E8]/60 hover:text-[#8B6914] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold text-[#F5F0E8] mb-4">Support</h4>
            <ul className="space-y-2">
              {["Contact Us", "Shipping Policy", "Returns", "Track Order", "FAQ"].map(item => (
                <li key={item}>
                  <a href="#" className="font-sans text-sm text-[#F5F0E8]/60 hover:text-[#8B6914] transition-colors">{item}</a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <p className="font-sans text-xs text-[#F5F0E8]/50 mb-1">Free delivery above ₹5,000</p>
              <p className="font-sans text-xs text-[#F5F0E8]/50">Easy 30-day returns</p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#F5F0E8]/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-sans text-xs text-[#F5F0E8]/40">© 2026 CraftedAura. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="font-sans text-xs text-[#F5F0E8]/40 hover:text-[#8B6914] transition-colors">Privacy Policy</a>
            <a href="#" className="font-sans text-xs text-[#F5F0E8]/40 hover:text-[#8B6914] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
