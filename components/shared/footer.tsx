import Link from "next/link";
import { Sparkles, Shield, Heart, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-cream-100 border-t border-forest-800">
      {/* Upper Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-forest-800/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-800/80 border border-gold-500/30 text-gold-400 text-xs font-medium uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              Private Circle
            </div>
            <h3 className="font-serif text-3xl sm:text-4xl text-cream-50 font-normal">
              Subscribe to the Botanical Gazette
            </h3>
            <p className="text-forest-400 text-sm max-w-lg leading-relaxed">
              Receive limited harvest release alerts, seasonal island rituals, and exclusive invitations to boutique pop-up experiences.
            </p>
          </div>

          <div className="lg:col-span-6">
            <form className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your refined email address..."
                required
                className="flex-1 bg-forest-800/60 border border-forest-500/40 rounded-full px-6 py-3.5 text-sm text-cream-50 placeholder-forest-400 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-900 font-semibold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 group whitespace-nowrap"
              >
                Join Gazette
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </form>
            <p className="text-[11px] text-forest-400 mt-3 pl-2">
              We respect your privacy. Unsubscribe at any moment. Zero spam guaranteed.
            </p>
          </div>
        </div>
      </div>

      {/* Main Navigation Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full border border-gold-500/50 flex items-center justify-center bg-forest-800">
                <Sparkles className="w-4 h-4 text-gold-400" />
              </div>
              <span className="font-serif text-xl tracking-wider text-cream-50 font-semibold">
                L&apos;ELIXIR DU COCO
              </span>
            </Link>
            <p className="text-forest-400 text-xs leading-relaxed max-w-sm">
              Artisanal single-origin virgin coconut oil harvested from wild coral atolls. Cold-pressed using granite millstones to preserve supreme biological purity.
            </p>
            <div className="pt-2 flex items-center gap-4 text-xs text-gold-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> 100% Organic Certified
              </span>
              <span className="flex items-center gap-1.5">
                <Heart className="w-4 h-4" /> Fair-Trade Harvest
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm text-gold-400 uppercase tracking-widest mb-4">
              Maison
            </h4>
            <ul className="space-y-2.5 text-xs text-forest-400 font-medium">
              <li>
                <Link href="/about" className="hover:text-cream-50 transition-colors">
                  Island Sourcing
                </Link>
              </li>
              <li>
                <Link href="/about#craftsmanship" className="hover:text-cream-50 transition-colors">
                  Stone Mill Extraction
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-cream-50 transition-colors">
                  Virgin Reserve Collection
                </Link>
              </li>
              <li>
                <Link href="/about#sustainability" className="hover:text-cream-50 transition-colors">
                  Ecological Integrity
                </Link>
              </li>
            </ul>
          </div>

          {/* Retail Partners */}
          <div>
            <h4 className="font-serif text-sm text-gold-400 uppercase tracking-widest mb-4">
              Stockists
            </h4>
            <ul className="space-y-2.5 text-xs text-forest-400 font-medium">
              <li>
                <a href="https://www.erewhonmarket.com" target="_blank" rel="noreferrer" className="hover:text-cream-50 transition-colors inline-flex items-center gap-1">
                  Erewhon Market <ArrowUpRight className="w-3 h-3 text-forest-500" />
                </a>
              </li>
              <li>
                <a href="https://www.sephora.com" target="_blank" rel="noreferrer" className="hover:text-cream-50 transition-colors inline-flex items-center gap-1">
                  Sephora Beauty <ArrowUpRight className="w-3 h-3 text-forest-500" />
                </a>
              </li>
              <li>
                <a href="https://www.wholefoodsmarket.com" target="_blank" rel="noreferrer" className="hover:text-cream-50 transition-colors inline-flex items-center gap-1">
                  Whole Foods Market <ArrowUpRight className="w-3 h-3 text-forest-500" />
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cream-50 transition-colors">
                  Boutique Retail Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal / Social */}
          <div>
            <h4 className="font-serif text-sm text-gold-400 uppercase tracking-widest mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs text-forest-400 font-medium">
              <li>
                <Link href="/contact" className="hover:text-cream-50 transition-colors">
                  Concierge Desk
                </Link>
              </li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-cream-50 transition-colors inline-flex items-center gap-1">
                  Instagram (@lelixirducoco) <ArrowUpRight className="w-3 h-3 text-forest-500" />
                </a>
              </li>
              <li>
                <Link href="/admin" className="hover:text-gold-400 transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-16 pt-8 border-t border-forest-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-forest-400 gap-4">
          <p>© {new Date().getFullYear()} L&apos;Elixir du Coco. All Rights Reserved. Pure Organic Elixir.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-cream-50 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-cream-50 cursor-pointer transition-colors">Terms of Heritage</span>
            <span className="hover:text-cream-50 cursor-pointer transition-colors">Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
