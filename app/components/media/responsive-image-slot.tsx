import Image from "next/image";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface ResponsiveImageSlotProps {
  /** Desktop-optimized asset (wider / editorial crop). */
  desktopSrc: string;
  /** Mobile-optimized asset (tighter crop / subject-forward). */
  mobileSrc: string;
  alt: string;
  className?: string;
  /** Optional label when photography is still loading. */
  fallback?: ReactNode;
  priority?: boolean;
  /** Min heights tune art direction per breakpoint. */
  desktopMinHeight?: string;
  mobileMinHeight?: string;
}

/**
 * Separate desktop/mobile sources from day one (see 05_ASSET_AND_IMAGE_SYSTEM.md).
 * Two layers (hidden md:block / md:hidden) keep Next Image optimization straightforward.
 */
export function ResponsiveImageSlot({
  desktopSrc,
  mobileSrc,
  alt,
  className,
  fallback,
  priority = false,
  desktopMinHeight = "min-h-[22rem] md:min-h-[28rem]",
  mobileMinHeight = "min-h-[20rem] md:hidden",
}: ResponsiveImageSlotProps) {
  return (
    <div className={cn("relative w-full overflow-hidden", className)}>
      <div
        className={cn("relative hidden w-full md:block", desktopMinHeight)}
      >
        <Image
          src={desktopSrc}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className={cn("relative w-full md:hidden", mobileMinHeight)}>
        <Image
          src={mobileSrc}
          alt={alt}
          fill
          priority={priority}
          className="object-cover"
          sizes="100vw"
        />
      </div>
      {fallback ? (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-muted/30 text-center text-xs font-medium tracking-wide text-muted-foreground uppercase">
          {fallback}
        </span>
      ) : null}
    </div>
  );
}
