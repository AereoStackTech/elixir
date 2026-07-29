"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, ArrowUpRight, Check, Droplet, ShoppingBag, Eye, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export interface ProductItem {
  id: string;
  name: string;
  slug: string;
  subtitle?: string | null;
  bottleSize: string;
  price: number;
  description: string;
  benefits: string;
  ingredients: string;
  usageTips: string;
  imageUrl: string;
  retailLink?: string | null;
  isFeatured: boolean;
}

export function ProductGrid({ products }: { products: ProductItem[] }) {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  return (
    <section id="reserve" className="py-24 bg-cream-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-50 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/30">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              The Virgin Collection
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl text-forest-900 font-normal">
              Curated Botanical Reserves
            </h2>
            <p className="text-forest-800/80 text-sm leading-relaxed">
              Explore our small-batch cold-pressed virgin formulations, presented in apothecary amber glass.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-gold-600 hover:text-gold-800 transition-colors border-b border-gold-500 pb-1 self-start md:self-auto"
          >
            View All Formulations ({products.length})
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-cream-50 rounded-3xl border border-cream-300 overflow-hidden shadow-xs hover:shadow-luxury hover:-translate-y-1.5 transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative h-80 w-full overflow-hidden bg-cream-200">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/30 via-transparent to-transparent" />
                
                {/* Size Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full glass-nav text-forest-900 text-[11px] font-semibold uppercase tracking-wider border border-cream-300">
                  {product.bottleSize}
                </div>

                {/* Quick View Button Overlay */}
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="absolute bottom-4 right-4 p-3 rounded-full bg-cream-50/90 text-forest-900 hover:bg-gold-500 hover:text-forest-900 shadow-md transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0"
                  title="Quick View Ritual Details"
                >
                  <Eye className="w-4 h-4" />
                </button>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-2xl text-forest-900 group-hover:text-gold-600 transition-colors">
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h3>
                    <span className="font-serif text-xl font-bold text-gold-600 whitespace-nowrap">
                      {formatPrice(product.price)}
                    </span>
                  </div>
                  {product.subtitle && (
                    <p className="text-xs font-medium text-forest-400 uppercase tracking-wider">
                      {product.subtitle}
                    </p>
                  )}
                  <p className="text-forest-800/80 text-xs line-clamp-2 leading-relaxed pt-1">
                    {product.description}
                  </p>
                </div>

                {/* Card Footer CTAs */}
                <div className="pt-4 border-t border-cream-200 flex items-center justify-between gap-3">
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-xs uppercase tracking-wider font-semibold text-forest-800 hover:text-gold-600 transition-colors flex items-center gap-1"
                  >
                    View Details
                  </Link>

                  {product.retailLink ? (
                    <a
                      href={product.retailLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 text-[11px] font-semibold uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-xs"
                    >
                      <ShoppingBag className="w-3 h-3 text-gold-400" />
                      Buy at Retailer
                    </a>
                  ) : (
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="px-4 py-2 rounded-full border border-gold-500/40 text-gold-700 hover:bg-gold-500 hover:text-forest-900 text-[11px] font-semibold uppercase tracking-wider transition-all"
                    >
                      Explore Formula
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-900/60 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-cream-50 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-cream-300 relative shadow-2xl space-y-6">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-cream-200 hover:bg-cream-300 text-forest-900 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="relative h-64 sm:h-auto rounded-2xl overflow-hidden bg-cream-200 border border-cream-300">
                <Image
                  src={selectedProduct.imageUrl}
                  alt={selectedProduct.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gold-600">
                    {selectedProduct.bottleSize}
                  </span>
                  <h3 className="font-serif text-3xl text-forest-900">
                    {selectedProduct.name}
                  </h3>
                  <p className="font-serif text-xl font-bold text-gold-600 mt-1">
                    {formatPrice(selectedProduct.price)}
                  </p>
                </div>

                <p className="text-forest-800/80 text-xs leading-relaxed">
                  {selectedProduct.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs uppercase tracking-wider font-bold text-forest-900 flex items-center gap-1.5">
                    <Droplet className="w-3.5 h-3.5 text-gold-500" /> Usage Ritual
                  </h4>
                  <p className="text-forest-700 text-xs leading-relaxed italic bg-cream-100 p-3 rounded-xl border border-cream-200">
                    &ldquo;{selectedProduct.usageTips}&rdquo;
                  </p>
                </div>

                <div className="pt-2 flex items-center gap-3">
                  <Link
                    href={`/products/${selectedProduct.slug}`}
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 px-4 py-3 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 text-xs uppercase tracking-widest font-semibold text-center transition-colors"
                  >
                    Full Product Specs
                  </Link>
                  {selectedProduct.retailLink && (
                    <a
                      href={selectedProduct.retailLink}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-3 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-900 text-xs uppercase tracking-widest font-semibold transition-colors inline-flex items-center gap-1"
                    >
                      Store <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
