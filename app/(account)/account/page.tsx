import Link from "next/link";

import { buttonVariants } from "@/app/components/ui/button-variants";
import { cn } from "@/lib/utils";

export default function AccountPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-2xl flex-1 flex-col gap-6 px-6 py-16">
      <h1 className="font-heading text-3xl">Account</h1>
      <p className="text-muted-foreground">
        Preferences and email settings — no dashboard browsing in MVP.
      </p>
      <Link
        href="/settings"
        className={cn(buttonVariants({ variant: "outline" }), "w-fit")}
      >
        Settings
      </Link>
      <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "px-0")}>
        ← Home
      </Link>
    </main>
  );
}
