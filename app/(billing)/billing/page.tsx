import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function BillingPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="font-heading text-3xl">Billing</h1>
      <p className="text-muted-foreground">
        Trial and subscription UI — Stripe-ready, mock-first until backend exists.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "px-0")}>
        ← Home
      </Link>
    </main>
  );
}
