import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { Sparkles, Lock } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Portal | L'Elixir du Coco",
  description: "Manage luxury coconut oil reserve formulations and customer concierge inquiries.",
};

export const revalidate = 0; // Dynamic server rendering for admin

export default async function AdminPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Serialize timestamps for Client Component
  const serializedInquiries = inquiries.map((i) => ({
    ...i,
    createdAt: i.createdAt.toISOString(),
  }));

  const serializedProducts = products.map((p) => ({
    ...p,
  }));

  return (
    <div className="py-16 sm:py-24 bg-cream-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Admin Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-cream-300 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream-200 text-forest-800 text-xs font-semibold uppercase tracking-widest border border-gold-500/20">
              <Lock className="w-3.5 h-3.5 text-gold-500" />
              Maison Management Portal
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl text-forest-900 font-normal mt-2">
              Brand Control & Catalog Suite
            </h1>
          </div>

          <div className="text-xs text-forest-600 font-medium bg-cream-50 px-4 py-2 rounded-xl border border-cream-300 self-start sm:self-auto">
            Status: <span className="text-gold-600 font-bold">Active Owner Session</span>
          </div>
        </div>

        {/* Dashboard Component */}
        <AdminDashboard
          products={serializedProducts}
          inquiries={serializedInquiries}
        />

      </div>
    </div>
  );
}
