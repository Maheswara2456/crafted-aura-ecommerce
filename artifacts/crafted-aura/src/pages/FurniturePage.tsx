import { useState, useEffect } from "react";
import { useSearch } from "wouter";
import { Filter, Search, ChevronRight } from "lucide-react";
import { useListProducts } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";

const FURNITURE_SUBCATS = ["All Furniture", "Sofas", "Chairs", "Tables", "Storage", "Beds"];
const SORT_OPTIONS = [
  { value: "newest", label: "Featured" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

export default function FurniturePage() {
  const searchStr = useSearch();
  const params = new URLSearchParams(searchStr);
  const [search, setSearch] = useState(params.get("search") || "");
  const [subcat, setSubcat] = useState("All Furniture");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);

  const queryParams: any = { category: "furniture", sort, page, limit: 12 };
  if (search) queryParams.search = search;
  if (subcat !== "All Furniture") queryParams.subcategory = subcat.toLowerCase();

  const { data, isLoading } = useListProducts(queryParams, { query: { keepPreviousData: true } as any });
  const products = data?.products ?? [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / 12);

  useEffect(() => { setPage(1); }, [search, subcat, sort]);

  return (
    <div className="min-h-screen bg-[#DDE6D0]">
      {/* Header */}
      <div className="bg-[#F5F0E8] border-b border-[#DDE6D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-2 text-xs font-sans text-[#6B5A3E] mb-3">
            <a href="/" className="hover:text-primary transition-colors">Home</a>
            <ChevronRight size={12} />
            <span className="text-[#2C2416]">Furniture</span>
          </div>
          <h1 className="font-serif text-4xl font-bold text-[#2C2416]">Furniture Collection</h1>
          <p className="font-sans text-sm text-[#6B5A3E] mt-2">Exquisite furniture pieces crafted with precision and passion</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-56 flex-shrink-0">
            <div className="bg-[#F5F0E8] rounded-2xl p-5 shadow-sm sticky top-24">
              <h3 className="font-sans text-sm font-semibold text-[#2C2416] mb-4 flex items-center gap-2">
                <Filter size={14} /> Categories
              </h3>
              <ul className="space-y-1">
                {FURNITURE_SUBCATS.map(cat => (
                  <li key={cat}>
                    <button
                      onClick={() => setSubcat(cat)}
                      className={`w-full text-left px-3 py-2 rounded-xl font-sans text-sm transition-colors flex items-center justify-between ${subcat === cat ? "bg-primary text-white font-medium" : "text-[#2C2416] hover:bg-[#DDE6D0]"}`}
                    >
                      {cat} <ChevronRight size={12} className="opacity-50" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B5A3E]" />
                <input
                  type="search"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search furniture..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#F5F0E8] border border-[#DDE6D0] font-sans text-sm text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-2 px-4 py-2.5 bg-[#F5F0E8] border border-[#DDE6D0] rounded-xl font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0] transition-colors">
                  <Filter size={14} /> Filter
                </button>
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="px-4 py-2.5 bg-[#F5F0E8] border border-[#DDE6D0] rounded-xl font-sans text-sm text-[#2C2416] outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>
            <p className="font-sans text-xs text-[#6B5A3E] mb-5">Showing {products.length} of {total} products</p>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="bg-[#F5F0E8] rounded-2xl overflow-hidden animate-pulse">
                    <div className="aspect-[4/3] bg-[#DDE6D0]" />
                    <div className="p-4 space-y-2">
                      <div className="h-3 bg-[#DDE6D0] rounded w-1/3" />
                      <div className="h-4 bg-[#DDE6D0] rounded w-3/4" />
                      <div className="h-3 bg-[#DDE6D0] rounded w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-serif text-2xl text-[#2C2416] mb-2">No products found</p>
                <p className="font-sans text-sm text-[#6B5A3E]">Try adjusting your search or filters</p>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.map((p, i) => (
                    <div key={p.id} className="fade-in" style={{ animationDelay: `${i * 0.05}s` }}>
                      <ProductCard product={p} />
                    </div>
                  ))}
                </div>
                {totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 mt-10">
                    <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-4 py-2 rounded-xl font-sans text-sm bg-[#F5F0E8] border border-[#DDE6D0] text-[#2C2416] hover:bg-[#DDE6D0] disabled:opacity-40 transition-colors">Prev</button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button key={i} onClick={() => setPage(i + 1)} className={`w-9 h-9 rounded-xl font-sans text-sm transition-colors ${page === i+1 ? "bg-primary text-white" : "bg-[#F5F0E8] text-[#2C2416] hover:bg-[#DDE6D0]"}`}>{i+1}</button>
                    ))}
                    <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-4 py-2 rounded-xl font-sans text-sm bg-[#F5F0E8] border border-[#DDE6D0] text-[#2C2416] hover:bg-[#DDE6D0] disabled:opacity-40 transition-colors">Next</button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
