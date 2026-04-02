import Link from "next/link";

import { buildProgress } from "@/lib/build-progress";

export default function FounderProgressPage() {
  return (
    <main className="mx-auto flex min-h-full w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-16">
      <header className="space-y-2">
        <p className="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
          Founder
        </p>
        <h1 className="font-heading text-3xl md:text-4xl">Build progress</h1>
        <p className="text-muted-foreground">
          Mirrors{" "}
          <code className="rounded bg-muted px-1.5 py-0.5 text-sm">
            lib/build-progress.ts
          </code>{" "}
          — update both when milestones change.
        </p>
      </header>

      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="mb-4 flex items-baseline justify-between gap-4">
          <h2 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Overall
          </h2>
          <span className="font-heading text-2xl tabular-nums">
            {buildProgress.overallPercent}%
          </span>
        </div>
        <div
          className="h-2 overflow-hidden rounded-full bg-muted"
          role="progressbar"
          aria-valuenow={buildProgress.overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Build progress"
        >
          <div
            className="h-full rounded-full bg-primary transition-[width]"
            style={{ width: `${buildProgress.overallPercent}%` }}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">Milestones</h2>
        <dl className="grid gap-4 rounded-2xl border border-border bg-card/50 p-6">
          <div>
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Current
            </dt>
            <dd className="mt-1 text-foreground">{buildProgress.currentMilestone}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
              Next
            </dt>
            <dd className="mt-1 text-foreground">{buildProgress.nextMilestone}</dd>
          </div>
        </dl>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">What to test next</h2>
        <ul className="list-inside list-disc space-y-2 text-muted-foreground">
          {buildProgress.whatToTestNext.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-heading text-xl">QA workflow</h2>
        <p className="text-muted-foreground">
          Run from repo root:{" "}
          {buildProgress.qaCommands.map((c) => (
            <code
              key={c}
              className="mr-2 inline-block rounded bg-muted px-2 py-1 text-sm text-foreground"
            >
              {c}
            </code>
          ))}
          — or <code className="rounded bg-muted px-2 py-1 text-sm">npm run qa</code> for all.
        </p>
      </section>

      <section className="rounded-2xl border border-dashed border-border bg-muted/30 p-6">
        <h2 className="font-heading text-lg">Note</h2>
        <p className="mt-2 text-muted-foreground">{buildProgress.founderNote}</p>
      </section>

      <Link href="/" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
        ← Back home
      </Link>
    </main>
  );
}
