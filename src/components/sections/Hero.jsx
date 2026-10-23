import { ArrowRight, Truck, ShieldCheck, Headphones, Tag } from "lucide-react";
import { SITE, IMAGES, whatsappLink } from "@/lib/site";

const benefits = [
  [Truck, "Local Store", "Eastgate Market"],
  [ShieldCheck, "Genuine Products", "Trusted Brands"],
  [Headphones, "Expert Support", "We're Here to Help"],
  [Tag, "Clear Pricing", "Best Deals Everyday"],
];

export default function Hero() {
  return (
    <section className="text-white">
      <div className="relative isolate min-h-[680px] overflow-hidden bg-[#030b1c] md:min-h-[620px] lg:min-h-[650px]">
        {/* Desktop: the client's laptop image runs behind the copy as one full hero composition. */}
        <img
          src={IMAGES.laptopHero}
          alt="Laptop with a blue, space-inspired display"
          className="absolute right-0 top-0 hidden h-full w-[68%] object-cover object-left md:block"
          fetchPriority="high"
          loading="eager"
          decoding="async"
        />
        {/* On mobile, keep the entire supplied laptop image visible above the overlaid copy. */}
        <img
          src={IMAGES.laptopHero}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[52%_center] opacity-70 md:hidden"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#030b1c] via-[#030b1c]/85 to-[#030b1c]/10 md:from-[#030b1c] md:via-[#030b1c]/60 md:to-transparent" />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#030b1c] via-transparent to-transparent md:hidden" />

        <div className="relative z-10 mx-auto flex min-h-[680px] max-w-[1400px] items-start justify-start px-5 pb-12 pt-[300px] sm:px-8 md:min-h-[620px] md:justify-center md:px-10 md:pb-12 md:pt-12 lg:min-h-[650px] lg:px-16">
          <div className="max-w-[660px]">
            <div className="mb-4 text-[10px] uppercase tracking-[0.18em] text-sky-300 md:text-[11px]">{SITE.eyebrow}</div>
            <h1 className="max-w-[640px] text-[42px] font-bold leading-[0.98] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-[64px]">
              Your next computer <span className="block text-tech-blue">starts here.</span>
            </h1>
            <p className="mt-5 max-w-[470px] text-[15px] leading-7 text-slate-200 md:text-base">{SITE.subtagline}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#collections" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-tech-blue px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-blue-500">
                Explore Products <ArrowRight className="h-4 w-4" />
              </a>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/45 bg-black/10 px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors hover:bg-white/10">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 divide-x divide-slate-200 border-t border-slate-200 bg-white text-slate-900 md:grid-cols-4">
        {benefits.map(([Icon, title, text]) => (
          <div key={title} className="px-3 py-5 text-center md:px-4 md:py-7">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-blue-50 text-tech-blue"><Icon className="h-6 w-6" /></div>
            <div className="text-[10px] font-bold uppercase tracking-[0.08em] md:text-[11px]">{title}</div>
            <div className="mt-1 text-xs text-slate-500">{text}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
