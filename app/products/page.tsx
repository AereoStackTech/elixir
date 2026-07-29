import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/sections/product-grid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Reserve Collection | L'Elixir du Coco",
  description:
    "Explore our complete range of raw cold-pressed virgin coconut oil formulations, botanical gold elixirs, and deep repair lipidic balms.",
};

export const revalidate = 60;

export default async function ProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <div className="py-12 bg-cream-100 min-h-screen">
      <ProductGrid products={products} />
    </div>
  );
}
