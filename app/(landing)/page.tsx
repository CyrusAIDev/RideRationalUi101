import Link from "next/link";

import { ResponsiveImageSlot } from "@/app/components/media/responsive-image-slot";
import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { getApiMode } from "@/lib/env";

export default function HomePage() {
  const mode = getApiMode();

  return (
    <main className="flex flex-1 flex-col">
      <section className="relative border-b border-border/60">
        <ResponsiveImageSlot
          desktopSrc="/images/hero/hero-desktop-01.svg"
          mobileSrc="/images/hero/hero-mobile-01.svg"
          alt="Warm placeholder hero — swap for editorial car photography"
          priority
          fallback="Hero photography slot"
        />
        <div className="relative mx-auto flex max-w-3xl flex-col gap-6 px-6 py-16 text-center md:py-24">
          <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
            RideRational · Vancouver-first
          </p>
          <h1 className="font-heading text-4xl leading-tight text-balance text-foreground md:text-5xl">
            Skip the worst depreciation. Get the car you actually want.
          </h1>
          <p className="text-lg text-muted-foreground text-pretty md:text-xl">
            Sweet-spot used cars, matched to your taste — delivered by email.
            Foundation route; full landing ships next.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/discovery"
              className={cn(buttonVariants({ size: "lg" }))}
            >
              Start discovery
            </Link>
            <Link
              href="/founder/progress"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              Founder progress
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">
            API mode: <span className="font-medium text-foreground">{mode}</span>{" "}
            (set <code className="rounded bg-muted px-1 py-0.5">NEXT_PUBLIC_API_MODE</code>{" "}
            to <code className="rounded bg-muted px-1 py-0.5">live</code> when backend exists)
          </p>
        </div>
      </section>
    </main>
  );
}
