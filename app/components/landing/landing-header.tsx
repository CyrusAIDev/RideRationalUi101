import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export function LandingHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 md:h-16 md:px-8">
        <Link
          href="/"
          className="font-heading text-lg tracking-tight text-foreground md:text-xl"
        >
          RideRational
        </Link>
        <nav
          className="flex items-center gap-2 text-sm md:gap-4"
          aria-label="Primary"
        >
          <Link
            href="#how-it-works"
            className="hidden text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            How it works
          </Link>
          <Link
            href="#faq"
            className="hidden text-muted-foreground transition-colors hover:text-foreground md:inline"
          >
            FAQ
          </Link>
          <Link
            href="/discovery"
            className={cn(buttonVariants({ size: "sm" }), "px-4")}
          >
            See your matches
          </Link>
        </nav>
      </div>
    </header>
  );
}
