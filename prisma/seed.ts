import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database with luxury coconut oil brand assets...");

  // Seed Products
  await prisma.product.deleteMany({});
  await prisma.product.createMany({
    data: [
      {
        slug: "raw-cold-pressed-reserve",
        name: "L'Elixir de Cocotier",
        subtitle: "Single-Origin Raw Cold-Pressed Virgin Reserve",
        bottleSize: "250 ml / 8.5 fl. oz.",
        price: 48.0,
        description:
          "Hand-harvested from wild-growing organic palms on protected South Pacific coral atolls. First cold-pressed within 3 hours of harvest using traditional artisanal granite stone mills to capture unheated nutrient purity.",
        benefits:
          "• Rich in 62% Medium-Chain Triglycerides (MCTs) & Lauric Acid\n• Deeply hydrates cellular skin structure without pore clogging\n• Restores radiant natural skin luminosity and velvet texture\n• Anti-oxidant powerhouse protecting skin against environmental stress",
        ingredients:
          "100% Organic Cold-Pressed Cocos Nucifera (Coconut) Oil. Unrefined, unbleached, non-deodorized, pesticide-free.",
        usageTips:
          "For Face & Body: Warm a quarter-sized amount between palms until melted into liquid silk. Press gently into clean skin morning and evening. For Hair: Apply to damp ends as a overnight repair mask.",
        imageUrl:
          "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1000&q=80",
        retailLink: "https://www.erewhonmarket.com",
        isFeatured: true,
      },
      {
        slug: "botanical-gold-infused-elixir",
        name: "L'Or Botanique Serum",
        subtitle: "Coconut Oil Infused with 24K Botanical Gold & Vanilla",
        bottleSize: "100 ml / 3.4 fl. oz.",
        price: 72.0,
        description:
          "An opulent elixir blending our rare cold-pressed virgin coconut oil with sun-drenched Tahitian Vanilla Bean and 24K bio-available botanical gold flakes for unparalleled skin glow and sensory indulgence.",
        benefits:
          "• Instantly illuminates tired skin with a natural sun-kissed sheen\n• Soothes micro-inflammation and promotes collagen resilience\n• Intensely aromatic natural Tahitian Vanilla olfactory experience\n• Non-greasy dry-oil absorption rate",
        ingredients:
          "Organic Cocos Nucifera (Coconut) Oil, Vanilla Planifolia Fruit Extract, Colloidal Gold, Helianthus Annuus Seed Oil, Tocopherol (Vitamin E).",
        usageTips:
          "Shake gently. Massage onto collarbones, shoulders, and legs for a golden hour radiance. Add 3 drops to your daily moisturizer for an illuminated skin finish.",
        imageUrl:
          "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=1000&q=80",
        retailLink: "https://www.sephora.com",
        isFeatured: true,
      },
      {
        slug: "nocturne-nourishing-balm",
        name: "Baume de Nuit Deep Repair",
        subtitle: "Concentrated Overnight Hair & Skin Lipidic Balm",
        bottleSize: "200 g / 7.0 oz.",
        price: 54.0,
        description:
          "Formulated for intensive nocturnal cell restoration. A velvety balm that solidifies at room temperature and melts upon contact to deliver high-density moisture barrier repair.",
        benefits:
          "• Seals skin moisture barrier overnight against humidity loss\n• Softens rough elbows, cuticles, and sun-damaged skin patches\n• Deeply conditions split hair ends and tames frizzy hair texture",
        ingredients:
          "Cocos Nucifera (Coconut) Oil, Butyrospermum Parkii (Shea Butter), Cera Alba (Organic Beeswax), Simmondsia Chinensis (Jojoba) Seed Oil.",
        usageTips:
          "Warm between fingertips and melt over face, neck, or dry body zones prior to sleep. Allow the natural lipid matrix to absorb overnight.",
        imageUrl:
          "https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=1000&q=80",
        retailLink: "https://www.wholefoodsmarket.com",
        isFeatured: true,
      },
    ],
  });

  // Seed Brand Stories
  await prisma.brandStory.deleteMany({});
  await prisma.brandStory.createMany({
    data: [
      {
        sectionKey: "sourcing",
        title: "Island Origin & Sacred Atolls",
        subtitle: "Ethically Sourced from Wild South Pacific Ecosystems",
        content:
          "Our coconuts are cultivated exclusively in isolated, pristine island micro-climates where palm roots draw rich mineral nutrients from volcanic soils and marine mist. Harvested by hand at peak ripeness when lauric acid content reaches optimum density.",
        imageUrl:
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        order: 1,
      },
      {
        sectionKey: "craftsmanship",
        title: "Cold-Pressed Stone Extraction",
        subtitle: "Zero Heat, Zero Solvents, Uncompromising Purity",
        content:
          "Modern industrial coconut oils use high-heat expellers and chemical deodorizers that destroy delicate vitamins and essential fatty acids. We extract our oil using centuries-old slow granite stone presses, keeping temperatures below 90°F to preserve the oil's living biological integrity.",
        imageUrl:
          "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=80",
        order: 2,
      },
      {
        sectionKey: "heritage",
        title: "The Alchemy of Tropical Care",
        subtitle: "Crafted for Conscious Connoisseurs of Pure Beauty",
        content:
          "Founded with a singular commitment to absolute purity, our digital home stands as an ode to sustainable luxury. Every amber glass jar embodies fair-trade island partnerships, zero plastic waste packaging, and uncompromised artisanal perfection.",
        imageUrl:
          "https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1000&q=80",
        order: 3,
      },
    ],
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
