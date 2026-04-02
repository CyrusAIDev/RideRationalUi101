import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function DiscoveryPage() {
  return (
    <main className="flex flex-1 flex-col gap-8">
      <header className="space-y-2">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Discovery
        </p>
        <h1 className="font-heading text-3xl text-balance md:text-4xl">
          What kind of car excites you?
        </h1>
        <p className="text-muted-foreground">
          Placeholder route — category-first steps ship in Phase 4.
        </p>
      </header>
      <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
        Back home
      </Link>
    </main>
  );
}
