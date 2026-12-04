import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X, PackageSearch } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CATEGORIES } from "@/lib/site";
import { PRODUCTS, formatPrice } from "@/data/products";

const categoryCount = (category) => PRODUCTS.filter((product) => product.category === category).length;
const countLabel = (category, count) => category === "Repairs & Services"
  ? `${count} ${count === 1 ? "service" : "services"}`
  : `${count} ${count === 1 ? "product" : "products"}`;

export default function ShopByCategory() {
  const [query, setQuery] = useState("");
  const matches = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return PRODUCTS.filter((product) =>
      [product.name, product.category, product.description]
        .some((value) => String(value || "").toLowerCase().includes(normalized))
    ).slice(0, 6);
  }, [query]);

  return (
    <section id="collections" className="scroll-mt-24 bg-slate-50">
      <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-8 md:py-16 lg:py-20">
        <div className="relative mb-8 max-w-2xl">
          <label htmlFor="category-product-search" className="sr-only">Search products and categories</label>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
            <Search className="h-5 w-5 shrink-0 text-tech-blue" aria-hidden="true" />
            <input
              id="category-product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search laptops, accessories, cables..."
              className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 md:text-base"
              autoComplete="off"
            />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear product search" className="rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"><X className="h-4 w-4" /></button>}
          </div>
          {query.trim() && (
            <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl" role="region" aria-label="Product search results">
              <div className="border-b border-slate-100 px-4 py-2 text-xs font-semibold text-slate-500">
                {matches.length ? `${matches.length}${PRODUCTS.filter((product) => [product.name, product.category, product.description].some((value) => String(value || "").toLowerCase().includes(query.trim().toLowerCase()))).length > matches.length ? "+" : ""} matching results` : "No matching products"}
              </div>
              {matches.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} onClick={() => setQuery("")} className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-b-0 hover:bg-slate-50">
                  <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-slate-100">
                    {product.image_url ? <Image src={product.image_url} alt="" fittingType="contain" className="h-full w-full object-contain p-1" loading="lazy" /> : <PackageSearch className="h-5 w-5 text-slate-400" />}
                  </div>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-900">{product.name}</span>
                    <span className="mt-0.5 block text-xs text-slate-500">{product.category}</span>
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold text-slate-900">{formatPrice(product)}</span>
                </Link>
              ))}
              {matches.length > 0 && <Link to={`/shop?q=${encodeURIComponent(query.trim())}`} onClick={() => setQuery("")} className="flex items-center justify-center gap-2 bg-slate-50 px-4 py-3 text-sm font-semibold text-tech-blue hover:bg-blue-50">View all results <ArrowRight className="h-4 w-4" /></Link>}
            </div>
          )}
        </div>

        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-tech-blue">Shop by Category</div>
            <h2 className="text-3xl font-bold tracking-[-0.04em] md:text-5xl">Popular Categories</h2>
          </div>
          <Link to="/shop" className="hidden items-center gap-2 text-sm font-semibold text-tech-blue md:flex">View All <ArrowRight className="h-4 w-4" /></Link>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-3 md:gap-5">
          {CATEGORIES.map((category) => {
            const count = categoryCount(category.name);
            return (
              <Link to={`/shop?cat=${encodeURIComponent(category.name)}`} key={category.name} className="last:odd:col-span-2 md:last:odd:col-span-1 group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
                <div className="aspect-[1.35] overflow-hidden bg-slate-100">
                  <Image src={category.image} alt={category.name} fittingType="fill" loading="lazy" className={`h-full w-full bg-white transition-transform duration-500 group-hover:scale-105 ${category.image.startsWith("/shop/") ? "object-cover" : "object-contain p-2"}`} />
                </div>
                <div className="flex min-h-[72px] items-center justify-between gap-2 p-3 md:p-4">
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold leading-snug md:text-sm">{category.name}</span>
                    <span className="mt-1 block text-[11px] text-slate-500">{countLabel(category.name, count)}</span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-tech-blue" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
