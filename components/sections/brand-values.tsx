import Image from "next/image";
import { Sparkles, Sun, Flame, Feather, CheckCircle2 } from "lucide-react";

export function BrandValues() {
  return (
    <section id="craftsmanship" className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            Uncompromised Pillars of Purity
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-forest-900 font-normal tracking-tight">
            Artisanal Mastery from <br className="hidden sm:inline" />
            <span className="italic font-light gold-gradient-text">
              Tree to Amber Glass.
            </span>
          </h2>
          <p className="text-forest-800/80 text-sm sm:text-base leading-relaxed">
            Where industrial brands deploy intense heat and deodorizing chemicals, L&apos;Elixir du Coco preserves nature&apos;s sacred lipid architecture through ancestral cold extraction.
          </p>
        </div>

        {/* 3 Value Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Pillar 1 */}
          <div className="bg-cream-100/70 border border-cream-300 rounded-3xl p-8 space-y-6 hover:shadow-luxury hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-forest-500 text-gold-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Sun className="w-7 h-7" />
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-forest-900">
                1. Single-Origin Atolls
              </h3>
              <p className="text-forest-800/80 text-sm leading-relaxed">
                Grown on remote Pacific coral atolls in mineral-packed soil, far removed from modern agricultural pollutants or urban smog.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-forest-600 border-t border-cream-300/80 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> Wild Organic Harvest
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> Ocean Mineral Spray
              </li>
            </ul>
          </div>

          {/* Pillar 2 */}
          <div className="bg-cream-100/70 border border-cream-300 rounded-3xl p-8 space-y-6 hover:shadow-luxury hover:-translate-y-1 transition-all duration-300 group relative">
            <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gold-500 text-forest-900 text-[10px] font-bold uppercase tracking-widest shadow-xs">
              Ancient Process
            </div>
            <div className="w-14 h-14 rounded-2xl bg-gold-500 text-forest-900 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Feather className="w-7 h-7" />
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-forest-900">
                2. Granite Stone Press
              </h3>
              <p className="text-forest-800/80 text-sm leading-relaxed">
                Extracted within 3 hours of harvest using slow granite millstones kept under 90°F, preserving active Lauric Acid and volatile aromas.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-forest-600 border-t border-cream-300/80 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> 0% Solvent / 0% Bleach
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> Living Lipid Integrity
              </li>
            </ul>
          </div>

          {/* Pillar 3 */}
          <div className="bg-cream-100/70 border border-cream-300 rounded-3xl p-8 space-y-6 hover:shadow-luxury hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 rounded-2xl bg-forest-500 text-gold-400 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Flame className="w-7 h-7" />
            </div>
            <div className="space-y-3">
              <h3 className="font-serif text-2xl text-forest-900">
                3. UV-Shield Glass
              </h3>
              <p className="text-forest-800/80 text-sm leading-relaxed">
                Bottled exclusively in apothecary-grade violet amber glass that blocks destructive light spectra, locking in freshness for 24+ months.
              </p>
            </div>
            <ul className="space-y-2 text-xs text-forest-600 border-t border-cream-300/80 pt-4">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> Zero Plastic Leaching
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold-600" /> Infinity Photonic Shield
              </li>
            </ul>
          </div>

        </div>

        {/* Feature Split Banner */}
        <div className="mt-20 rounded-3xl bg-forest-900 text-cream-50 p-8 sm:p-12 overflow-hidden relative shadow-luxury">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-gold-400 font-serif text-sm uppercase tracking-widest font-semibold">
                Sustainably Crafted
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-cream-50 font-normal leading-snug">
                Every jar supports wild island palm conservation and fair-wage farming collectives.
              </h3>
              <p className="text-forest-400 text-sm leading-relaxed">
                We believe true luxury never compromises ecological ethics. Our island partner communities receive 100% fair-market trade premiums, ensuring generational stewardship of wild coconut forests.
              </p>
            </div>
            <div className="lg:col-span-5 relative h-64 rounded-2xl overflow-hidden border border-forest-800">
              <Image
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80"
                alt="South Pacific Coral Atoll Coconut Palm Reserve"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
