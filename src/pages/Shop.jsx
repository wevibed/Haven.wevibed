import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Search, X } from "lucide-react";
import { PRODUCTS, CATEGORY_ORDER } from "@/data/products";
import PageShell from "@/components/layout/PageShell";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";

const CATS = ["All", ...CATEGORY_ORDER];

export default function Shop() {
  const location = useLocation();
  const [cat, setCat] = useState(() => {
    const c = new URLSearchParams(window.location.search).get("cat");
    return CATS.includes(c) ? c : "All";
  });
  const [query, setQuery] = useState(() => new URLSearchParams(window.location.search).get("q") || "");
  const products = PRODUCTS;

  useEffect(() => {
    const requestedCategory = new URLSearchParams(location.search).get("cat");
    setCat(CATS.includes(requestedCategory) ? requestedCategory : "All");
    const requestedQuery = new URLSearchParams(location.search).get("q");
    setQuery(requestedQuery || "");
  }, [location.search]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return products.filter((product) => {
      const inCategory = cat === "All" || product.category === cat;
      const matchesSearch = !normalized || [product.name, product.category, product.description]
        .some((value) => String(value || "").toLowerCase().includes(normalized));
      return inCategory && matchesSearch;
    });
  }, [cat, products, query]);

  return <PageShell>
    <PageHeader label="Technology Store" title="Shop" subtitle="Browse Cenacle Computers’ laptops, accessories, components, smartwatches, software and services. Please confirm current availability before visiting." />
    <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-8">
      <div className="mb-5 max-w-2xl">
        <label htmlFor="shop-product-search" className="sr-only">Search products</label>
        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
          <Search className="h-5 w-5 shrink-0 text-tech-blue" aria-hidden="true" />
          <input id="shop-product-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by product name, category or keyword..." autoComplete="off" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400 md:text-base" />
          {query && <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="rounded-md p-1 text-slate-500 hover:bg-slate-100"><X className="h-4 w-4" /></button>}
        </div>
      </div>
      <div className="mb-7 flex flex-wrap gap-2">
        {CATS.map((category) => {
          const count = category === "All" ? products.length : products.filter((product) => product.category === category).length;
          return <button key={category} type="button" onClick={() => setCat(category)} className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${cat === category ? "border-tech-blue bg-tech-blue text-white" : "border-slate-200 bg-white hover:border-blue-300"}`}>
            {category} <span className={cat === category ? "text-white/75" : "text-slate-400"}>({count})</span>
          </button>;
        })}
      </div>
      <div className="mb-5 flex items-center justify-between gap-4 text-sm text-slate-500">
        <span>{filtered.length ? `Showing ${filtered.length} ${filtered.length === 1 ? "result" : "results"}` : "No products found"}</span>
        {(query || cat !== "All") && <button type="button" onClick={() => { setQuery(""); setCat("All"); }} className="font-semibold text-tech-blue hover:underline">Clear filters</button>}
      </div>
      {filtered.length ? <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5 lg:grid-cols-6">{filtered.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center"><Search className="mx-auto mb-3 h-8 w-8 text-slate-400" /><h2 className="text-lg font-semibold text-slate-900">No matching products</h2><p className="mt-1 text-sm text-slate-500">Try a different search term or select another category.</p></div>}
    </section>
  </PageShell>;
}
