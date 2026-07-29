import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/utils";
import { Sparkles, ArrowLeft, ShoppingBag, Droplet, ShieldCheck, Heart, CheckCircle2, Share2 } from "lucide-react";
import { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const resolvedParams = await params;
  const product = await prisma.product.findUnique({
    where: { slug: resolvedParams.slug },
  });

  if (!product) {
    return { title: "Product Not Found | L'Elixir du Coco" };
  }

  return {
    title: `${product.name} | L'Elixir du Coco Virgin Reserve`,
    description: product.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const product = await prisma.product.findUnique({
    where: { slug: resolvedParams.slug },
  });

  if (!product) {
    notFound();
  }

  const benefitsList = product.benefits
    .split("\n")
    .map((b) => b.replace(/^[•\-\*]\s*/, "").trim())
    .filter(Boolean);

  return (
    <div className="py-16 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Back Link */}
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-forest-700 hover:text-gold-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Virgin Collection
        </Link>

        {/* Product Details Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Product Gallery Image */}
          <div className="lg:col-span-6 relative h-[450px] sm:h-[550px] rounded-3xl overflow-hidden border border-cream-300 shadow-2xl bg-cream-50">
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              priority
              className="object-cover"
            />
            <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full glass-nav text-forest-900 text-xs font-semibold uppercase tracking-wider border border-cream-300">
              {product.bottleSize}
            </div>
          </div>

          {/* Right Column: Product Information & Ritual Specs */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
                <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                Raw Cold-Pressed Formula
              </div>

              <h1 className="font-serif text-4xl sm:text-5xl text-forest-900 font-normal">
                {product.name}
              </h1>

              {product.subtitle && (
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gold-600">
                  {product.subtitle}
                </p>
              )}

              <div className="flex items-center gap-4 pt-2">
                <span className="font-serif text-3xl font-bold text-forest-900">
                  {formatPrice(product.price)}
                </span>
                <span className="text-xs text-forest-400 font-medium">
                  Taxes Included • Complimented Island Delivery
                </span>
              </div>
            </div>

            <p className="text-forest-800/80 text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>

            {/* Retail Action CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4 border-t border-b border-cream-300 py-6">
              {product.retailLink ? (
                <a
                  href={product.retailLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto flex-1 px-8 py-4 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 font-semibold text-xs uppercase tracking-widest transition-all shadow-luxury flex items-center justify-center gap-2 group"
                >
                  <ShoppingBag className="w-4 h-4 text-gold-400" />
                  Purchase via Authorized Stockist
                </a>
              ) : (
                <Link
                  href="/#retailers"
                  className="w-full sm:w-auto flex-1 px-8 py-4 rounded-full bg-forest-500 hover:bg-forest-800 text-cream-50 font-semibold text-xs uppercase tracking-widest transition-all shadow-luxury flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4 text-gold-400" />
                  Locate Retail Stockist
                </Link>
              )}

              <Link
                href="/contact"
                className="w-full sm:w-auto px-6 py-4 rounded-full border border-forest-500/30 hover:border-gold-500 text-forest-900 bg-cream-50 font-semibold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
              >
                Inquire Concierge
              </Link>
            </div>

            {/* Key Benefits */}
            <div className="space-y-3">
              <h3 className="font-serif text-xl text-forest-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-gold-500" /> Key Botanical Benefits
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {benefitsList.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-forest-800/90">
                    <CheckCircle2 className="w-4 h-4 text-gold-600 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Usage Ritual & Ingredients Tabbed Display */}
            <div className="space-y-6 pt-4">
              {/* Usage Tip Card */}
              <div className="bg-cream-50 p-6 rounded-2xl border border-cream-300 space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-bold text-forest-900 flex items-center gap-2">
                  <Droplet className="w-4 h-4 text-gold-500" /> Application & Ritual Tips
                </h4>
                <p className="text-forest-700 text-xs sm:text-sm leading-relaxed italic">
                  {product.usageTips}
                </p>
              </div>

              {/* Ingredients Card */}
              <div className="bg-cream-50 p-6 rounded-2xl border border-cream-300 space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-bold text-forest-900 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-gold-500" /> Complete Ingredient Integrity
                </h4>
                <p className="text-forest-700 text-xs sm:text-sm leading-relaxed">
                  {product.ingredients}
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
