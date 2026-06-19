import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingCart, User, Search, Menu, X, ChevronDown, LogOut } from "lucide-react";
import { useGetCart, useGetMe } from "@workspace/api-client-react";
import { isLoggedIn, removeToken, getCurrentUser } from "@/lib/auth";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [location, navigate] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchVal, setSearchVal] = useState("");
  const loggedIn = isLoggedIn();
  const currentUser = getCurrentUser();
  const queryClient = useQueryClient();

  const { data: cart } = useGetCart({
  query: {
    queryKey: ["cart"],
    enabled: loggedIn,
  },
});
  const cartCount = cart?.items?.reduce((s, i) => s + i.quantity, 0) ?? 0;

  function handleLogout() {
    removeToken();
    queryClient.clear();
    navigate("/");
    setUserMenuOpen(false);
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchVal.trim()) {
      navigate(`/furniture?search=${encodeURIComponent(searchVal.trim())}`);
      setSearchOpen(false);
      setSearchVal("");
    }
  }

  return (
    <header className="sticky top-0 z-50 bg-[#F5F0E8]/95 backdrop-blur-sm border-b border-[#DDE6D0] shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none">
            <span className="font-serif text-xl lg:text-2xl font-bold text-[#2C2416] tracking-tight">CraftedAura</span>
            <span className="text-[10px] font-sans text-[#6B5A3E] tracking-[0.2em] uppercase">Handcrafted. Premium. Timeless.</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="/" className={cn("font-sans text-sm font-medium transition-colors hover:text-primary", location === "/" ? "text-primary border-b-2 border-primary pb-0.5" : "text-[#2C2416]")}>
              Home
            </Link>
            <div className="relative" onMouseEnter={() => setCollectionsOpen(true)} onMouseLeave={() => setCollectionsOpen(false)}>
              <button className="flex items-center gap-1 font-sans text-sm font-medium text-[#2C2416] hover:text-primary transition-colors">
                Collections <ChevronDown size={14} />
              </button>
              {collectionsOpen && (
                <div className="absolute top-full left-0 mt-1 w-44 bg-[#F5F0E8] rounded-xl shadow-lg border border-[#DDE6D0] py-2 slide-in">
                  <Link href="/furniture" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] hover:text-primary transition-colors" onClick={() => setCollectionsOpen(false)}>Furniture</Link>
                  <Link href="/decor" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] hover:text-primary transition-colors" onClick={() => setCollectionsOpen(false)}>Decor</Link>
                  <Link
  href="/orders"
  className={cn(
    "font-sans text-sm font-medium transition-colors hover:text-primary",
    location === "/orders"
      ? "text-primary"
      : "text-[#2C2416]"
  )}
>
  My Bookings
</Link>
                </div>
              )}
            </div>
            <Link href="/furniture" className={cn("font-sans text-sm font-medium transition-colors hover:text-primary", location === "/furniture" ? "text-primary" : "text-[#2C2416]")}>Furniture</Link>
            <Link href="/decor" className={cn("font-sans text-sm font-medium transition-colors hover:text-primary", location === "/decor" ? "text-primary" : "text-[#2C2416]")}>Decor</Link>
            <Link
  href="/orders"
  className={cn(
    "font-sans text-sm font-medium transition-colors hover:text-primary",
    location === "/orders"
      ? "text-primary"
      : "text-[#2C2416]"
  )}
>
  My Bookings
</Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative">
              <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded-lg hover:bg-[#DDE6D0] transition-colors text-[#2C2416]">
                <Search size={20} />
              </button>
              {searchOpen && (
                <form onSubmit={handleSearch} className="absolute right-0 top-full mt-2 bg-[#F5F0E8] rounded-xl shadow-lg border border-[#DDE6D0] p-3 w-64 slide-in">
                  <input
                    autoFocus
                    type="search"
                    value={searchVal}
                    onChange={e => setSearchVal(e.target.value)}
                    placeholder="Search products..."
                    className="w-full px-3 py-2 rounded-lg bg-[#DDE6D0] text-sm font-sans text-[#2C2416] placeholder-[#6B5A3E] outline-none focus:ring-2 focus:ring-primary/30"
                  />
                </form>
              )}
            </div>

            {/* User */}
            <div className="relative">
              <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="p-2 rounded-lg hover:bg-[#DDE6D0] transition-colors text-[#2C2416]">
                <User size={20} />
              </button>
              {userMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-[#F5F0E8] rounded-xl shadow-lg border border-[#DDE6D0] py-2 slide-in">
                  {loggedIn ? (
                    <>
                      <div className="px-4 py-2 border-b border-[#DDE6D0] mb-1">
                        <p className="text-xs font-sans text-[#6B5A3E]">Signed in as</p>
                        <p className="text-sm font-sans font-medium text-[#2C2416] truncate">{currentUser?.email}</p>
                      </div>
                      <Link href="/orders" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] transition-colors" onClick={() => setUserMenuOpen(false)}>My Bookings</Link>
                      {currentUser?.role === "admin" && (
                        <Link href="/admin" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] transition-colors" onClick={() => setUserMenuOpen(false)}>Admin Panel</Link>
                      )}
                      <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm font-sans text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2">
                        <LogOut size={14} /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] transition-colors" onClick={() => setUserMenuOpen(false)}>Login</Link>
                      <Link href="/register" className="block px-4 py-2 text-sm font-sans text-[#2C2416] hover:bg-[#DDE6D0] transition-colors" onClick={() => setUserMenuOpen(false)}>Register</Link>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Cart */}
            <Link href="/cart" className="relative p-2 rounded-lg hover:bg-[#DDE6D0] transition-colors text-[#2C2416]">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-white text-xs font-sans font-semibold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? "9+" : cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu toggle */}
            <button className="lg:hidden p-2 rounded-lg hover:bg-[#DDE6D0] transition-colors" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#DDE6D0] py-4 space-y-2 fade-in">
            <Link href="/" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>Home</Link>
            <Link href="/furniture" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>Furniture</Link>
            <Link href="/decor" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>Decor</Link>
            <Link
  href="/orders"
  className={cn(
    "font-sans text-sm font-medium transition-colors hover:text-primary",
    location === "/orders"
      ? "text-primary"
      : "text-[#2C2416]"
  )}
>
  My Bookings
</Link>
            {loggedIn ? (
              <>
                <Link href="/orders" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>My Bookings</Link>
                <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="block w-full text-left px-3 py-2 rounded-lg font-sans text-sm text-red-600 hover:bg-red-50">Logout</button>
              </>
            ) : (
              <>
                <Link href="/login" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>Login</Link>
                <Link href="/register" className="block px-3 py-2 rounded-lg font-sans text-sm text-[#2C2416] hover:bg-[#DDE6D0]" onClick={() => setMobileOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
