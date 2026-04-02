import type { CategorySlug } from "@/lib/api/types";

export const landingImagePaths = {
  hero: {
    desktop: "/images/hero/hero-desktop-01.svg",
    mobile: "/images/hero/hero-mobile-01.svg",
  },
  howItWorks: {
    desktop: "/images/editorial/section-howitworks-desktop.svg",
    mobile: "/images/editorial/section-howitworks-mobile.svg",
  },
  sweetSpot: {
    desktop: "/images/editorial/section-sweetspot-desktop.svg",
    mobile: "/images/editorial/section-sweetspot-mobile.svg",
  },
  contrast: {
    boringDesktop: "/images/contrast/boring-default-desktop.svg",
    boringMobile: "/images/contrast/boring-default-mobile.svg",
    sweetDesktop: "/images/contrast/sweet-spot-desktop.svg",
    sweetMobile: "/images/contrast/sweet-spot-mobile.svg",
  },
} as const;

export function categoryImagePaths(slug: CategorySlug): {
  desktop: string;
  mobile: string;
} {
  return {
    desktop: `/images/categories/${slug}-desktop.svg`,
    mobile: `/images/categories/${slug}-mobile.svg`,
  };
}
