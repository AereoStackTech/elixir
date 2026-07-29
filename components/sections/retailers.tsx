import { ArrowUpRight, Store, Building2, Globe2, Sparkles } from "lucide-react";

export function Retailers() {
  const stockists = [
    {
      name: "Erewhon Market",
      location: "Los Angeles & Malibu, CA",
      type: "Organic Luxury Grocer",
      link: "https://www.erewhonmarket.com",
      badge: "In Stock",
    },
    {
      name: "Sephora Prestige",
      location: "Select Global Flagships",
      type: "Clean Beauty Boutique",
      link: "https://www.sephora.com",
      badge: "Exclusive Partner",
    },
    {
      name: "Whole Foods Market",
      location: "Nationwide Flagships",
      type: "Whole Body Natural Care",
      link: "https://www.wholefoodsmarket.com",
      badge: "In Stock",
    },
    {
      name: "Net-a-Porter Beauty",
      location: "Global Online Destination",
      type: "Luxury E-Commerce",
      link: "https://www.net-a-porter.com",
      badge: "Online Reserve",
    },
  ];

  return (
    <section id="retailers" className="py-24 bg-cream-50 relative border-t border-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
            <Store className="w-3.5 h-3.5 text-gold-500" />
            Global Availability
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl text-forest-900 font-normal">
            Where to Experience L&apos;Elixir
          </h2>
          <p className="text-forest-800/80 text-sm leading-relaxed">
            Our virgin coconut oil reserves are showcased exclusively through select luxury retail partners and premium organic stockists worldwide.
          </p>
        </div>

        {/* Stockist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stockists.map((item, idx) => (
            <div
              key={idx}
              className="bg-cream-100 rounded-2xl p-6 border border-cream-300 flex flex-col justify-between space-y-4 hover:border-gold-500/50 hover:shadow-luxury transition-all group"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gold-600 px-2 py-0.5 rounded-full bg-gold-500/10">
                    {item.badge}
                  </span>
                  <Store className="w-4 h-4 text-forest-400 group-hover:text-gold-500 transition-colors" />
                </div>
                <h3 className="font-serif text-xl text-forest-900 group-hover:text-gold-600 transition-colors pt-1">
                  {item.name}
                </h3>
                <p className="text-xs font-medium text-forest-500 flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-gold-600" /> {item.location}
                </p>
                <p className="text-[11px] text-forest-400 font-light">
                  {item.type}
                </p>
              </div>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="pt-4 border-t border-cream-200 text-xs font-semibold uppercase tracking-wider text-forest-800 hover:text-gold-600 flex items-center justify-between transition-colors"
              >
                Visit Partner Store
                <ArrowUpRight className="w-4 h-4 text-gold-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          ))}
        </div>

        {/* Retail Wholesale Inquiry CTA */}
        <div className="mt-16 text-center bg-cream-200/50 border border-cream-300 rounded-2xl p-8 max-w-xl mx-auto space-y-3">
          <h4 className="font-serif text-xl text-forest-900">
            Interested in becoming an Authorized Boutique Stockist?
          </h4>
          <p className="text-forest-700 text-xs leading-relaxed">
            We partner with premier spas, luxury hotels, and organic clean-beauty boutiques.
          </p>
          <div className="pt-2">
            <a
              href="/contact"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-gold-700 hover:text-gold-900 border-b border-gold-500 pb-0.5"
            >
              Submit Wholesale Retail Application <Sparkles className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
