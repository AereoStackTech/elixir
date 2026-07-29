import { prisma } from "@/lib/prisma";
import { Hero } from "@/components/sections/hero";
import { BrandValues } from "@/components/sections/brand-values";
import { ProductGrid } from "@/components/sections/product-grid";
import { Retailers } from "@/components/sections/retailers";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowRight, Quote, ShieldCheck, Heart } from "lucide-react";

export const revalidate = 60; // revalidate every 60 seconds

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  const stories = await prisma.brandStory.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="space-y-0">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Brand Pillars */}
      <BrandValues />

      {/* 3. Product Collection Showcase */}
      <ProductGrid products={products} />

      {/* 4. Brand Heritage & Story Highlight */}
      <section className="py-24 bg-cream-50 relative border-t border-cream-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 relative h-[450px] sm:h-[550px] rounded-3xl overflow-hidden shadow-2xl border-4 border-cream-100">
              <Image
                src="https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80"
                alt="Granite Stone Cold-Press Extraction"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-8 left-8 right-8 p-6 glass-nav rounded-2xl border border-gold-500/30 text-cream-50">
                <span className="text-[10px] uppercase font-bold tracking-widest text-gold-600">
                  Granite Extraction • Island Atolls
                </span>
                <h4 className="font-serif text-xl text-forest-900 mt-1">
                  &ldquo;Cold-pressed under 90°F to safeguard the living lipid matrix.&rdquo;
                </h4>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                Ancestral Craftsmanship
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl text-forest-900 font-normal">
                Beyond Organic. <br />
                <span className="italic font-light gold-gradient-text">
                  Unrefined Perfection.
                </span>
              </h2>

              <p className="text-forest-800/80 text-sm sm:text-base leading-relaxed">
                Industrial coconut oils rely on high-temperature expellers, bleaching clays, and synthetic deodorizers to standardize yield. L&apos;Elixir du Coco honors nature&apos;s slow cadence. We press wild-harvested coconuts within 3 hours using heavy granite stones.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-cream-100 p-4 rounded-2xl border border-cream-300">
                  <h4 className="font-serif text-lg text-forest-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-gold-600" /> 0% Chemicals
                  </h4>
                  <p className="text-forest-700 text-xs mt-1">
                    Free from hexane, bleaching agents, or preservatives.
                  </p>
                </div>

                <div className="bg-cream-100 p-4 rounded-2xl border border-cream-300">
                  <h4 className="font-serif text-lg text-forest-900 flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-gold-600" /> Fair Island Trade
                  </h4>
                  <p className="text-forest-700 text-xs mt-1">
                    Direct trade premiums paid to indigenous island families.
                  </p>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 text-xs font-semibold uppercase tracking-widest transition-all shadow-luxury group"
                >
                  Read Our Full Story
                  <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. Editorial Press & Accolades */}
      <section className="py-20 bg-forest-900 text-cream-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <Quote className="w-10 h-10 text-gold-400 mx-auto opacity-60 mb-3" />
            <h3 className="font-serif text-2xl sm:text-3xl text-cream-50">
              Celebrated by Connoisseurs of Clean Beauty
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-forest-800/60 border border-forest-700 rounded-3xl p-8 space-y-4">
              <p className="text-cream-100/90 text-sm italic leading-relaxed">
                &ldquo;The holy grail of virgin coconut oil. Absorbs instantly into the skin, leaving a velvety golden luminosity without greasy residue.&rdquo;
              </p>
              <div className="pt-2 border-t border-forest-700/60 flex items-center justify-between text-xs">
                <span className="font-serif text-gold-400 font-bold uppercase tracking-widest">
                  VOGUE BEAUTY
                </span>
                <span className="text-forest-400">Editor&apos;s Pick</span>
              </div>
            </div>

            <div className="bg-forest-800/60 border border-forest-700 rounded-3xl p-8 space-y-4">
              <p className="text-cream-100/90 text-sm italic leading-relaxed">
                &ldquo;L&apos;Elixir du Coco redefines sustainable tropical luxury. The aroma alone transports you directly to a private South Pacific sanctuary.&rdquo;
              </p>
              <div className="pt-2 border-t border-forest-700/60 flex items-center justify-between text-xs">
                <span className="font-serif text-gold-400 font-bold uppercase tracking-widest">
                  ELLE INTERNATIONAL
                </span>
                <span className="text-forest-400">Green Beauty Winner</span>
              </div>
            </div>

            <div className="bg-forest-800/60 border border-forest-700 rounded-3xl p-8 space-y-4">
              <p className="text-cream-100/90 text-sm italic leading-relaxed">
                &ldquo;An extraordinary single-origin formulation rich in active Lauric Acid. Essential for anyone serious about natural skin barrier repair.&rdquo;
              </p>
              <div className="pt-2 border-t border-forest-700/60 flex items-center justify-between text-xs">
                <span className="font-serif text-gold-400 font-bold uppercase tracking-widest">
                  BAZAAR BOTANICALS
                </span>
                <span className="text-forest-400">5-Star Review</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Authorized Retailers */}
      <Retailers />
    </div>
  );
}
