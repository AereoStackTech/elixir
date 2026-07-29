"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema, ProductInput } from "@/lib/validations";
import { createProduct, deleteProduct } from "@/app/actions/product";
import { formatPrice } from "@/lib/utils";
import {
  PackagePlus,
  Trash2,
  Inbox,
  Sparkles,
  PlusCircle,
  CheckCircle2,
  AlertCircle,
  ShoppingBag,
  ExternalLink,
  Layers,
} from "lucide-react";
import Image from "next/image";

export interface SerializedProduct {
  id: string;
  name: string;
  slug: string;
  subtitle: string | null;
  bottleSize: string;
  price: number;
  description: string;
  benefits: string;
  ingredients: string;
  usageTips: string;
  imageUrl: string;
  retailLink: string | null;
  isFeatured: boolean;
}

export interface SerializedInquiry {
  id: string;
  name: string;
  email: string;
  subject: string | null;
  message: string;
  status: string;
  createdAt: string;
}

export function AdminDashboard({
  products,
  inquiries,
}: {
  products: SerializedProduct[];
  inquiries: SerializedInquiry[];
}) {
  const [activeTab, setActiveTab] = useState<"products" | "inquiries" | "add-product">("products");
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStatus, setFormStatus] = useState<{
    success?: boolean;
    message?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductInput>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: "",
      slug: "",
      subtitle: "",
      bottleSize: "250 ml / 8.5 fl. oz.",
      price: 45.0,
      description: "",
      benefits: "• Rich in 60%+ Lauric Acid & MCTs\n• Deep lipid barrier hydration",
      ingredients: "100% Organic Cold-Pressed Virgin Cocos Nucifera (Coconut) Oil.",
      usageTips: "Warm between palms and massage gently onto clean skin or hair.",
      imageUrl: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80",
      retailLink: "",
      isFeatured: true,
    },
  });

  const handleCreateProduct = async (data: ProductInput) => {
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const res = await createProduct(data);
      if (res.success) {
        setFormStatus({
          success: true,
          message: res.message,
        });
        reset();
        setActiveTab("products");
      } else {
        setFormStatus({
          success: false,
          message: res.message || "Failed to create product.",
        });
      }
    } catch (err) {
      setFormStatus({
        success: false,
        message: "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    setIsDeleting(id);
    await deleteProduct(id);
    setIsDeleting(null);
  };

  return (
    <div className="space-y-8">
      {/* Top Tab Bar */}
      <div className="flex flex-wrap items-center gap-3 bg-cream-50 p-2 rounded-2xl border border-cream-300 shadow-xs">
        <button
          onClick={() => setActiveTab("products")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === "products"
              ? "bg-forest-500 text-cream-50 shadow-md"
              : "text-forest-800 hover:bg-cream-200"
          }`}
        >
          <Layers className="w-4 h-4" /> Products ({products.length})
        </button>

        <button
          onClick={() => setActiveTab("inquiries")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ${
            activeTab === "inquiries"
              ? "bg-forest-500 text-cream-50 shadow-md"
              : "text-forest-800 hover:bg-cream-200"
          }`}
        >
          <Inbox className="w-4 h-4 text-gold-400" /> Customer Inquiries ({inquiries.length})
        </button>

        <button
          onClick={() => setActiveTab("add-product")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all ml-auto ${
            activeTab === "add-product"
              ? "bg-gold-500 text-forest-900 shadow-md"
              : "bg-gold-500/20 text-gold-700 hover:bg-gold-500/30"
          }`}
        >
          <PackagePlus className="w-4 h-4" /> Add New Formulation
        </button>
      </div>

      {/* Tab 1: Products List */}
      {activeTab === "products" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-cream-50 rounded-2xl border border-cream-300 overflow-hidden shadow-xs space-y-4 p-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-cream-200">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                    <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-forest-900/80 text-cream-50 text-[10px] font-semibold uppercase">
                      {product.bottleSize}
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl text-forest-900">{product.name}</h3>
                    <p className="text-xs text-gold-600 font-bold font-serif">
                      {formatPrice(product.price)}
                    </p>
                    <p className="text-forest-700 text-xs line-clamp-2 mt-1">
                      {product.description}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-cream-200 flex items-center justify-between gap-2">
                  <a
                    href={`/products/${product.slug}`}
                    target="_blank"
                    className="text-xs text-forest-700 hover:text-gold-600 font-semibold inline-flex items-center gap-1"
                  >
                    Preview <ExternalLink className="w-3 h-3" />
                  </a>

                  <button
                    onClick={() => handleDelete(product.id)}
                    disabled={isDeleting === product.id}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Customer Inquiries */}
      {activeTab === "inquiries" && (
        <div className="space-y-6">
          {inquiries.length === 0 ? (
            <div className="bg-cream-50 rounded-2xl p-12 text-center border border-cream-300 space-y-2">
              <Inbox className="w-8 h-8 text-forest-400 mx-auto" />
              <h4 className="font-serif text-lg text-forest-900">No Inquiries Received Yet</h4>
              <p className="text-xs text-forest-600">Messages sent via the Concierge desk will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inquiry) => (
                <div
                  key={inquiry.id}
                  className="bg-cream-50 rounded-2xl p-6 border border-cream-300 shadow-xs space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h4 className="font-serif text-lg text-forest-900 font-semibold">
                        {inquiry.name}
                      </h4>
                      <p className="text-xs text-gold-600 font-medium">{inquiry.email}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full bg-forest-100 text-forest-800">
                        {inquiry.subject || "General"}
                      </span>
                      <span className="text-[10px] text-forest-400">
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-forest-800 bg-cream-100 p-4 rounded-xl border border-cream-200 leading-relaxed">
                    &ldquo;{inquiry.message}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Add New Product Form */}
      {activeTab === "add-product" && (
        <div className="bg-cream-50 rounded-3xl p-8 border border-cream-300 shadow-luxury space-y-6 max-w-3xl">
          <div className="space-y-1">
            <h3 className="font-serif text-2xl text-forest-900">
              Create New Formulation
            </h3>
            <p className="text-xs text-forest-600">
              Add a new virgin coconut oil reserve product to your digital home catalog.
            </p>
          </div>

          {formStatus && (
            <div
              className={`p-4 rounded-2xl flex items-center gap-3 text-xs border ${
                formStatus.success
                  ? "bg-forest-50 border-forest-500/30 text-forest-900"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              {formStatus.success ? (
                <CheckCircle2 className="w-4 h-4 text-gold-600" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-500" />
              )}
              <span>{formStatus.message}</span>
            </div>
          )}

          <form onSubmit={handleSubmit(handleCreateProduct)} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Product Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. L'Elixir Rose Infusion"
                  {...register("name")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
                {errors.name && <p className="text-[10px] text-red-600">{errors.name.message}</p>}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  URL Slug *
                </label>
                <input
                  type="text"
                  placeholder="e.g. elixir-rose-infusion"
                  {...register("slug")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
                {errors.slug && <p className="text-[10px] text-red-600">{errors.slug.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Subtitle
                </label>
                <input
                  type="text"
                  placeholder="e.g. Damask Rose & Virgin Coconut"
                  {...register("subtitle")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Bottle Size *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 250 ml / 8.5 fl. oz."
                  {...register("bottleSize")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Price ($ USD) *
                </label>
                <input
                  type="number"
                  step="0.01"
                  {...register("price", { valueAsNumber: true })}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-forest-900 uppercase">
                Description *
              </label>
              <textarea
                rows={3}
                placeholder="Product narrative and luxury positioning..."
                {...register("description")}
                className="w-full bg-cream-100 border border-cream-300 rounded-xl p-3 text-xs text-forest-900 resize-none"
              />
              {errors.description && (
                <p className="text-[10px] text-red-600">{errors.description.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Benefits List *
                </label>
                <textarea
                  rows={3}
                  placeholder="• Benefit 1&#10;• Benefit 2"
                  {...register("benefits")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl p-3 text-xs text-forest-900 resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Usage Tips *
                </label>
                <textarea
                  rows={3}
                  placeholder="How to apply..."
                  {...register("usageTips")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl p-3 text-xs text-forest-900 resize-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-forest-900 uppercase">
                Ingredients *
              </label>
              <input
                type="text"
                placeholder="Full INCI ingredient list..."
                {...register("ingredients")}
                className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Image URL *
                </label>
                <input
                  type="text"
                  placeholder="https://..."
                  {...register("imageUrl")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
                {errors.imageUrl && (
                  <p className="text-[10px] text-red-600">{errors.imageUrl.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-forest-900 uppercase">
                  Retail Partner Link (Optional)
                </label>
                <input
                  type="text"
                  placeholder="https://www.erewhonmarket.com"
                  {...register("retailLink")}
                  className="w-full bg-cream-100 border border-cream-300 rounded-xl px-3.5 py-2.5 text-xs text-forest-900"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-full bg-gold-500 hover:bg-gold-600 text-forest-900 font-semibold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2"
            >
              <PlusCircle className="w-4 h-4" /> Save Formulation to Catalog
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
