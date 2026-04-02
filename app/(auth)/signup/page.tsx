import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function SignupPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-1 flex-col justify-center gap-6 px-6 py-16">
      <h1 className="font-heading text-3xl">Create your account</h1>
      <p className="text-muted-foreground">
        Signup form lands in Phase 5 — email + password only.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "px-0")}>
        ← Home
      </Link>
    </main>
  );
}
