import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-md flex-1 flex-col justify-center gap-6 px-6 py-16">
      <h1 className="font-heading text-3xl">Welcome back</h1>
      <p className="text-muted-foreground">
        Login form placeholder — wire to auth when ready.
      </p>
      <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "px-0")}>
        ← Home
      </Link>
    </main>
  );
}
