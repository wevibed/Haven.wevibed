import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { SITE } from "@/lib/site";

function scrollToId(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function focusSearch(id) {
  window.setTimeout(() => {
    const input = document.getElementById(id);
    if (input) {
      input.focus();
      input.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, 180);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const go = (target) => {
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      window.setTimeout(() => scrollToId(target), 180);
    } else scrollToId(target);
  };

  const openSearch = () => {
    setOpen(false);
    if (location.pathname === "/") {
      focusSearch("category-product-search");
    } else if (location.pathname === "/shop") {
      focusSearch("shop-product-search");
    } else {
      navigate("/shop");
      focusSearch("shop-product-search");
    }
  };

  return (
    <>
      <div className="w-full bg-tech-navy px-3 py-2 text-center text-[9px] uppercase tracking-[0.14em] text-white md:text-[10px]">
        Shop B29 · Eastgate Market, Harare <span className="mx-2 opacity-40">|</span> Sales · Accessories · Repairs
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
        <div className="mx-auto grid h-[72px] max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-3 md:h-[84px] md:px-8">
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => setOpen(true)} className="rounded-md p-1 md:hidden" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
            <nav className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.12em] md:flex">
              <Link to="/shop">Shop</Link>
              <button type="button" onClick={() => go("collections")}>Categories</button>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </nav>
          </div>
          <Link to="/" aria-label="Cenacle Computers home" className="flex items-center justify-center">
            <img src={SITE.logo} alt="Cenacle Computers — all brands on board" className="h-[58px] w-[138px] object-contain md:h-[72px] md:w-[172px]" />
          </Link>
          <div className="flex items-center justify-end gap-3 md:gap-4">
            <button type="button" onClick={openSearch} aria-label="Search products" className="rounded-md p-1.5 transition-colors hover:bg-slate-100"><Search className="h-5 w-5" /></button>
            <Link to="/shop" aria-label="Shopping cart" className="relative rounded-md p-1.5"><ShoppingCart className="h-5 w-5" /><span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-tech-blue text-[8px] text-white">0</span></Link>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-white">
          <div className="flex h-[72px] items-center justify-between border-b border-slate-200 px-5">
            <Link to="/" onClick={() => setOpen(false)} aria-label="Cenacle Computers home"><img src={SITE.logo} alt="Cenacle Computers" className="h-[58px] w-[132px] object-contain" /></Link>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu"><X className="h-6 w-6" /></button>
          </div>
          <nav className="flex flex-col gap-7 px-6 pt-10 text-3xl font-bold">
            <Link onClick={() => setOpen(false)} to="/shop">Shop</Link>
            <button className="text-left" onClick={() => go("collections")}>Categories</button>
            <Link onClick={() => setOpen(false)} to="/about">About</Link>
            <Link onClick={() => setOpen(false)} to="/contact">Contact</Link>
            <button className="flex items-center gap-3 text-left" onClick={openSearch}><Search className="h-7 w-7 text-tech-blue" /> Search products</button>
          </nav>
          <div className="mt-auto px-6 pb-10 text-sm text-slate-500">{SITE.addressLine1}<br />{SITE.addressLine2}<br />{SITE.phoneDisplay}</div>
        </div>
      )}
    </>
  );
}
