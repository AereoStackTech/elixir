"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Menu, X, ShoppingBag, ShieldCheck } from "lucide-react";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-full border border-gold-500/40 flex items-center justify-center bg-cream-50 group-hover:border-gold-500 transition-colors">
              <Sparkles className="w-5 h-5 text-gold-500" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl tracking-wider font-semibold text-forest-900 group-hover:text-gold-600 transition-colors">
                L&apos;ELIXIR DU COCO
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-forest-400 font-medium">
                Maison de Pureté • South Pacific
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs tracking-widest font-medium uppercase text-forest-800">
            <Link
              href="/#reserve"
              className="hover:text-gold-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all"
            >
              The Reserve
            </Link>
            <Link
              href="/about"
              className="hover:text-gold-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all"
            >
              Our Craft & Story
            </Link>
            <Link
              href="/products"
              className="hover:text-gold-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all"
            >
              Collection
            </Link>
            <Link
              href="/contact"
              className="hover:text-gold-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-gold-500 hover:after:w-full after:transition-all"
            >
              Concierge
            </Link>
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/admin"
              className="text-xs uppercase tracking-widest text-forest-400 hover:text-forest-800 transition-colors border-r border-cream-300 pr-4"
            >
              Admin Portal
            </Link>
            <Link
              href="/#retailers"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-forest-500 text-cream-50 hover:bg-forest-800 transition-all shadow-sm hover:shadow-luxury"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-gold-400" />
              Find Stockist
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-forest-900 hover:bg-cream-200 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-cream-50 border-b border-cream-300 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <Link
            href="/#reserve"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm uppercase tracking-widest font-medium text-forest-900 py-2 border-b border-cream-200"
          >
            The Reserve
          </Link>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm uppercase tracking-widest font-medium text-forest-900 py-2 border-b border-cream-200"
          >
            Our Craft & Story
          </Link>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm uppercase tracking-widest font-medium text-forest-900 py-2 border-b border-cream-200"
          >
            Collection
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm uppercase tracking-widest font-medium text-forest-900 py-2 border-b border-cream-200"
          >
            Concierge & Contact
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm uppercase tracking-widest font-medium text-gold-600 py-2 border-b border-cream-200"
          >
            Admin Management
          </Link>
          <div className="pt-2">
            <Link
              href="/#retailers"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-forest-500 text-cream-50"
            >
              <ShoppingBag className="w-4 h-4 text-gold-400" />
              Find Authorized Stockists
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
