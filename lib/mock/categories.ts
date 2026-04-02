import type { CategorySlug } from "@/lib/api/types";

export interface MockCategory {
  slug: CategorySlug;
  label: string;
  blurb: string;
}

/** Curated launch categories — aligns with 01_PRODUCT_AND_AVATAR.md */
export const mockCategories: MockCategory[] = [
  {
    slug: "sports-car",
    label: "Sports car",
    blurb: "Two-seat energy, weekend roads.",
  },
  {
    slug: "performance-sedan",
    label: "Performance sedan",
    blurb: "Daily usable, quietly quick.",
  },
  {
    slug: "hot-hatch",
    label: "Hot hatch",
    blurb: "Compact, clever, fun.",
  },
  {
    slug: "luxury-suv",
    label: "Luxury SUV",
    blurb: "Comfort-first, still special.",
  },
  {
    slug: "rugged-luxury",
    label: "Rugged luxury",
    blurb: "Capability without compromise.",
  },
  {
    slug: "premium-gt",
    label: "Premium GT",
    blurb: "Distance eating, style intact.",
  },
];
