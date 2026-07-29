import Image from "next/image";
import Link from "next/link";
import { Sparkles, Sun, ShieldCheck, Heart, Droplet, ArrowRight, Award } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story & Sourcing | L'Elixir du Coco",
  description:
    "Discover our South Pacific island sourcing, granite stone mill extraction, and zero-compromise commitment to unrefined virgin coconut oil purity.",
};

export default async function AboutPage() {
  const brandStories = await prisma.brandStory.findMany({
    orderBy: { order: "asc" },
  });

  return (
    <div className="py-16 sm:py-24 bg-cream-100 space-y-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Hero */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
            <Sparkles className="w-3.5 h-3.5 text-gold-500" />
            Maison de Pureté
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl text-forest-900 font-normal">
            The Legend of Pure <br />
            <span className="italic font-light gold-gradient-text">
              Tropical Sourcing & Craft.
            </span>
          </h1>
          <p className="text-forest-800/80 text-base sm:text-lg leading-relaxed">
            Born from a reverence for the South Pacific&apos;s wild coconut groves. We preserve ancient stone-milling traditions to bring you unrefined, single-origin virgin coconut elixir.
          </p>
        </div>

        {/* Hero Visual Banner */}
        <div className="mt-12 relative h-96 sm:h-[500px] rounded-3xl overflow-hidden shadow-2xl border-4 border-cream-50">
          <Image
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80"
            alt="South Pacific Coral Atoll Island Sanctuary"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-cream-50 max-w-2xl space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-gold-400">
              Isolated Coral Atolls • Protected Ecosystem
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-cream-50">
              Where ocean mineral mist meets sun-drenched palm canopies.
            </h3>
          </div>
        </div>

        {/* Dynamic Brand Story Sections */}
        <div className="mt-24 space-y-20">
          {brandStories.map((story, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={story.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Image */}
                <div
                  className={`lg:col-span-6 relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-cream-300 shadow-luxury ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <Image
                    src={
                      story.imageUrl ||
                      "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80"
                    }
                    alt={story.title}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div
                  className={`lg:col-span-6 space-y-4 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {story.subtitle && (
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      {story.subtitle}
                    </span>
                  )}
                  <h2 className="font-serif text-3xl sm:text-4xl text-forest-900 font-normal">
                    {story.title}
                  </h2>
                  <p className="text-forest-800/80 text-sm sm:text-base leading-relaxed">
                    {story.content}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quality Guarantees Grid */}
        <div className="mt-28 bg-cream-50 rounded-3xl p-8 sm:p-12 border border-cream-300 shadow-luxury space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h3 className="font-serif text-3xl text-forest-900">
              The 5 Sacred Guarantees
            </h3>
            <p className="text-forest-700 text-xs sm:text-sm">
              Our uncompromising standard for every bottle released from our atelier.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            <div className="text-center space-y-2 p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <Sun className="w-6 h-6 text-gold-500 mx-auto" />
              <h4 className="font-serif text-sm font-bold text-forest-900">Wild Harvest</h4>
              <p className="text-[11px] text-forest-700">Zero synthetic fertilizers or chemicals</p>
            </div>

            <div className="text-center space-y-2 p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <Droplet className="w-6 h-6 text-gold-500 mx-auto" />
              <h4 className="font-serif text-sm font-bold text-forest-900">Granite Pressed</h4>
              <p className="text-[11px] text-forest-700">Under 90°F cold extraction process</p>
            </div>

            <div className="text-center space-y-2 p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <ShieldCheck className="w-6 h-6 text-gold-500 mx-auto" />
              <h4 className="font-serif text-sm font-bold text-forest-900">100% Unrefined</h4>
              <p className="text-[11px] text-forest-700">No bleaching clays or deodorizers</p>
            </div>

            <div className="text-center space-y-2 p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <Heart className="w-6 h-6 text-gold-500 mx-auto" />
              <h4 className="font-serif text-sm font-bold text-forest-900">Fair Trade</h4>
              <p className="text-[11px] text-forest-700">Direct island farmer compensation</p>
            </div>

            <div className="text-center space-y-2 p-4 bg-cream-100 rounded-2xl border border-cream-200">
              <Award className="w-6 h-6 text-gold-500 mx-auto" />
              <h4 className="font-serif text-sm font-bold text-forest-900">Violet Glass</h4>
              <p className="text-[11px] text-forest-700">Apothecary UV photonic protection</p>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 text-center space-y-6">
          <h3 className="font-serif text-3xl text-forest-900">
            Ready to Experience True Virgin Alchemy?
          </h3>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 font-semibold text-xs uppercase tracking-widest transition-all shadow-luxury group"
          >
            Explore The Virgin Reserve
            <ArrowRight className="w-4 h-4 text-gold-400 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </div>
  );
}
