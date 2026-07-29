import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, ShieldCheck, Award, Droplet } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden bg-cream-100">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 w-[600px] h-[600px] rounded-full bg-gold-400/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-forest-400/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-50 border border-gold-500/30 shadow-xs text-forest-800 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              100% Raw Cold-Pressed Virgin Reserve
            </div>

            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal text-forest-900 leading-[1.1] tracking-tight">
              Pure Tropical <br />
              <span className="italic font-light gold-gradient-text">
                Botanical Alchemy.
              </span>
            </h1>

            <p className="text-forest-800/80 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Harvested from wild coral atolls. Cold-pressed using traditional granite stone millstones under 90°F to retain the unadulterated lipid matrix, natural Lauric Acid, and exquisite tropical aroma.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/products"
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 font-semibold text-xs uppercase tracking-widest transition-all shadow-luxury hover:shadow-glow flex items-center justify-center gap-2 group"
              >
                Explore The Reserve
                <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/#retailers"
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-forest-500/30 hover:border-gold-500 text-forest-900 bg-cream-50/60 hover:bg-cream-50 font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                Find Stockists
              </Link>
            </div>

            {/* Key Assurance Badges */}
            <div className="pt-8 border-t border-cream-300/80 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
              <div className="space-y-1 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start text-gold-600 gap-1 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4" /> 62% MCTs
                </div>
                <p className="text-[11px] text-forest-400">Lauric Acid Dense</p>
              </div>

              <div className="space-y-1 text-center lg:text-left border-l border-cream-300 pl-4">
                <div className="flex items-center justify-center lg:justify-start text-gold-600 gap-1 text-xs font-bold uppercase tracking-wider">
                  <Droplet className="w-4 h-4" /> Raw & Unheated
                </div>
                <p className="text-[11px] text-forest-400">Granite Stone Pressed</p>
              </div>

              <div className="space-y-1 text-center lg:text-left border-l border-cream-300 pl-4">
                <div className="flex items-center justify-center lg:justify-start text-gold-600 gap-1 text-xs font-bold uppercase tracking-wider">
                  <Award className="w-4 h-4" /> Single-Origin
                </div>
                <p className="text-[11px] text-forest-400">Fair Trade Certified</p>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Hero Presentation */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-cream-50">
              <Image
                src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80"
                alt="L'Elixir du Coco Virgin Cold-Pressed Reserve Bottle"
                fill
                priority
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-transparent" />

              {/* Floating Quality Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-nav border border-gold-500/30 text-cream-50 flex items-center justify-between shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-500/20 border border-gold-400 flex items-center justify-center">
                    <Droplet className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-forest-900">
                      L&apos;Elixir Reserve 250ml
                    </h4>
                    <p className="text-[11px] text-forest-600">Limited Island Harvest Batch #84</p>
                  </div>
                </div>
                <span className="font-serif text-lg font-bold text-gold-600">$48.00</span>
              </div>
            </div>

            {/* Decorative Gold Seal */}
            <div className="absolute -bottom-6 -left-6 w-24 h-24 rounded-full bg-gold-500/90 backdrop-blur-md text-forest-900 border-2 border-cream-50 flex flex-col items-center justify-center p-2 text-center shadow-xl hidden sm:flex">
              <Sparkles className="w-5 h-5 mb-0.5" />
              <span className="text-[9px] font-bold uppercase tracking-widest leading-tight">
                Crafted in Small Batches
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
