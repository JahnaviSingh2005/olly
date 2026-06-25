import { useState } from "react";
import { Search, ShoppingCart, ChevronDown, Menu, X } from "lucide-react";
import { categories, navLinks } from "../data/content";

export default function Header() {
  const [shopOpen, setShopOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-black/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo */}
        <a href="#" className="flex items-center shrink-0">
          <img
            src="https://www.olly.com/cdn/shop/t/301/assets/logo-magenta.svg?v=2"
            alt="OLLY"
            className="h-6 sm:h-7 w-auto"
          />
        </a>

        {/* Desktop nav — ALL CAPS, tracked, small */}
        <nav className="hidden lg:flex items-center gap-6">
          {/* Shop All Categories dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopOpen(true)}
            onMouseLeave={() => setShopOpen(false)}
          >
            <button
              className="flex items-center gap-1 text-[11px] font-body font-bold uppercase tracking-widest text-charcoal hover:text-olly-magenta transition-colors"
            >
              Shop All Categories <ChevronDown size={12} />
            </button>
            {shopOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[520px]">
                <div className="bg-white rounded-xl shadow-xl p-6 grid grid-cols-2 gap-3 border border-black/5">
                  {categories.map((c) => (
                    <a
                      key={c}
                      href="#"
                      className="text-[12px] font-body font-medium text-charcoal hover:text-olly-magenta px-2 py-1 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      {c}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] font-body font-bold uppercase tracking-widest text-charcoal hover:text-olly-magenta transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right icons — Search, LOGIN text, SHOP NOW outlined, Cart */}
        <div className="flex items-center gap-4">
          <button aria-label="Search" className="hidden sm:inline-flex text-charcoal hover:text-olly-magenta transition-colors">
            <Search size={18} />
          </button>

          <a
            href="#"
            className="hidden sm:inline-flex text-[11px] font-body font-bold uppercase tracking-widest text-charcoal hover:text-olly-magenta transition-colors"
          >
            Login
          </a>

          {/* Outlined pill SHOP NOW button */}
          <a
            href="#"
            className="hidden sm:inline-flex items-center border-2 border-olly-magenta text-olly-magenta font-body font-bold text-[11px] uppercase tracking-widest px-4 py-1.5 rounded-full hover:bg-olly-magenta hover:text-white transition-colors"
          >
            Shop Now
          </a>

          <button aria-label="Cart" className="text-charcoal hover:text-olly-magenta transition-colors">
            <ShoppingCart size={18} />
          </button>

          <button
            aria-label="Menu"
            className="lg:hidden text-charcoal"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-black/10 px-6 py-4 space-y-3">
          <p className="text-charcoal/50 text-[10px] uppercase tracking-widest">Shop</p>
          <div className="grid grid-cols-2 gap-2">
            {categories.map((c) => (
              <a key={c} href="#" className="text-[12px] font-body text-charcoal/80 py-1 hover:text-olly-magenta">
                {c}
              </a>
            ))}
          </div>
          <hr className="border-black/5" />
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="block text-[11px] font-body font-bold uppercase tracking-widest py-1 text-charcoal hover:text-olly-magenta"
            >
              {link.label}
            </a>
          ))}
          <a href="#" className="block text-[11px] font-body font-bold uppercase tracking-widest py-1 text-charcoal hover:text-olly-magenta">
            Login
          </a>
        </div>
      )}
    </header>
  );
}
