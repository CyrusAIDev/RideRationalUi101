import Link from "next/link";

import type { ApiMode } from "@/lib/env";

export function LandingFooter({ apiMode }: { apiMode: ApiMode }) {
  return (
    <footer className="border-t border-border/60 bg-muted/25">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between md:px-8">
        <div>
          <p className="font-heading text-lg text-foreground">RideRational</p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            Sweet-spot used cars matched to you — by email. Vancouver-first.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
          <Link
            href="/discovery"
            className="text-foreground/90 underline-offset-4 hover:underline"
          >
            Discovery
          </Link>
          <Link
            href="/signup"
            className="text-foreground/90 underline-offset-4 hover:underline"
          >
            Sign up
          </Link>
          <Link
            href="/account"
            className="text-foreground/90 underline-offset-4 hover:underline"
          >
            Account
          </Link>
          <Link
            href="/founder/progress"
            className="text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            Founder progress
          </Link>
        </div>
      </div>
      <div className="border-t border-border/40 py-4 text-center text-xs text-muted-foreground">
        <span className="mr-2">© {new Date().getFullYear()} RideRational.</span>
        <span>
          API mode: <span className="font-medium text-foreground">{apiMode}</span>
        </span>
      </div>
    </footer>
  );
}
