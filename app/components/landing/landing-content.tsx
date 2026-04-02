import Link from "next/link";
import { Mail, MapPin, ShieldCheck, Sparkles } from "lucide-react";

import { ResponsiveImageSlot } from "@/app/components/media/responsive-image-slot";
import { buttonVariants } from "@/app/components/ui/button-variants";
import { landingImagePaths, categoryImagePaths } from "@/lib/landing/assets";
import { mockCategories } from "@/lib/mock";
import { cn } from "@/lib/utils";

import { FadeIn } from "./fade-in";

const faqItems: { q: string; a: string }[] = [
  {
    q: "Is this a car marketplace?",
    a: "No. RideRational is email-first: we surface sweet-spot opportunities matched to you instead of a browsing-heavy dashboard.",
  },
  {
    q: "What does “sweet spot” mean?",
    a: "Cars that have already absorbed much of their steepest depreciation — so you focus budget on the car, not the first-owner cliff.",
  },
  {
    q: "Where do you operate?",
    a: "We’re Vancouver-first and building thoughtfully across Canada. Local opportunities are core to what we send.",
  },
  {
    q: "How does the trial work?",
    a: "Start with a 7-day free trial. Cancel anytime. During the trial you’ll receive daily sends when we find relevant matches.",
  },
];

export function LandingContent() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroSection />
      <TrustStrip />
      <HowItWorksSection />
      <SweetSpotSection />
      <ContrastSection />
      <CategoryDesireSection />
      <TeaserCtaSection />
      <FaqSection />
      <PricingSection />
      <FinalCtaSection />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/50">
      <ResponsiveImageSlot
        desktopSrc={landingImagePaths.hero.desktop}
        mobileSrc={landingImagePaths.hero.mobile}
        alt="Premium used car in warm, bright editorial light"
        priority
        desktopMinHeight="min-h-[22rem] md:min-h-[36rem] lg:min-h-[40rem]"
        mobileMinHeight="min-h-[20rem] md:hidden"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10"
        aria-hidden
      />
      <FadeIn className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto max-w-4xl px-5 pb-10 pt-6 text-center md:px-8 md:pb-14 md:text-left">
          <p className="text-xs font-medium tracking-[0.22em] text-muted-foreground uppercase">
            Vancouver-first · Sweet-spot used
          </p>
          <h1 className="mt-4 font-heading text-4xl leading-[1.08] tracking-tight text-balance text-foreground md:text-5xl lg:text-[3.25rem]">
            Skip the worst depreciation. Get the car you actually want.
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-pretty text-muted-foreground md:mx-0 md:text-xl">
            We find desirable used cars past the steepest part of the curve — then
            email the best local matches to you.
          </p>
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-start sm:gap-4">
            <Link
              href="/discovery"
              className={cn(buttonVariants({ size: "lg" }), "h-11 px-6 text-base")}
            >
              See what you could be driving
            </Link>
            <Link
              href="#how-it-works"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 border-border/80 bg-background/60 px-6 text-base backdrop-blur-sm",
              )}
            >
              How it works
            </Link>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function TrustStrip() {
  const items = [
    { icon: MapPin, label: "Vancouver-first hunt" },
    { icon: Sparkles, label: "Sweet-spot economics" },
    { icon: Mail, label: "Email-first concierge" },
    { icon: ShieldCheck, label: "Clear assumptions" },
  ];
  return (
    <FadeIn>
      <section
        className="border-b border-border/50 bg-muted/35"
        aria-label="Trust and positioning"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 py-6 md:justify-between md:px-8">
          {items.map(({ icon: Icon, label }) => (
            <div
              key={label}
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
            >
              <Icon className="size-4 shrink-0 text-primary" aria-hidden />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>
    </FadeIn>
  );
}

function HowItWorksSection() {
  const steps = [
    {
      title: "Tell us what excites you",
      body: "Pick a lane — performance sedan, hot hatch, luxury SUV, and more.",
    },
    {
      title: "Share budget comfort",
      body: "Monthly, cash, or both — we respect how you actually buy.",
    },
    {
      title: "Get sweet-spot sends",
      body: "We watch locally and email the best-fit opportunities — no endless browsing.",
    },
  ];
  return (
    <FadeIn>
      <section
        id="how-it-works"
        className="scroll-mt-20 border-b border-border/50 bg-background"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:gap-14 md:px-8 md:py-24 lg:gap-20">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              Simple path
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-foreground md:text-4xl">
              How RideRational works
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Three calm steps — then we do the hunting. Built for busy people who
              want a better car without living inside listings.
            </p>
            <ol className="mt-10 space-y-8">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-card font-heading text-sm text-primary"
                    aria-hidden
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground">{s.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
            <ResponsiveImageSlot
              desktopSrc={landingImagePaths.howItWorks.desktop}
              mobileSrc={landingImagePaths.howItWorks.mobile}
              alt="Calm editorial frame for how RideRational works"
              desktopMinHeight="min-h-[16rem] md:min-h-[22rem]"
              mobileMinHeight="min-h-[14rem] md:hidden"
            />
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function SweetSpotSection() {
  return (
    <FadeIn>
      <section
        id="sweet-spot"
        className="scroll-mt-20 border-b border-border/50 bg-muted/20"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:gap-14 md:px-8 md:py-24">
          <div className="order-2 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm md:order-1">
            <ResponsiveImageSlot
              desktopSrc={landingImagePaths.sweetSpot.desktop}
              mobileSrc={landingImagePaths.sweetSpot.mobile}
              alt="Depreciation curve and sweet-spot window — editorial"
              desktopMinHeight="min-h-[16rem] md:min-h-[22rem]"
              mobileMinHeight="min-h-[14rem] md:hidden"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              The idea
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-foreground md:text-4xl">
              The sweet spot is where desire meets smarter ownership
            </h2>
            <p className="mt-4 text-muted-foreground">
              New cars can shed value fast. The sweet spot is the band where a car
              you actually want has already taken that hit — so more of your budget
              goes to the drive, not the cliff.
            </p>
            <p className="mt-4 text-sm text-muted-foreground">
              We estimate opportunities using ownership economics and clear
              assumptions — not hype.
            </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function ContrastSection() {
  return (
    <FadeIn>
      <section className="border-b border-border/50 bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl tracking-tight text-foreground md:text-4xl">
              Boring default vs. sweet-spot used
            </h2>
            <p className="mt-3 text-muted-foreground">
              Same monthly comfort — a very different driveway.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 md:gap-8">
            <article className="flex flex-col overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm">
              <ResponsiveImageSlot
                desktopSrc={landingImagePaths.contrast.boringDesktop}
                mobileSrc={landingImagePaths.contrast.boringMobile}
                alt="Neutral default vehicle choice"
                desktopMinHeight="min-h-[12rem] md:min-h-[14rem]"
                mobileMinHeight="min-h-[11rem] md:hidden"
              />
              <div className="p-6">
                <h3 className="font-heading text-xl text-foreground">
                  The obvious default
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  The safe spec everyone picks. Fine — but rarely exciting.
                </p>
              </div>
            </article>
            <article className="flex flex-col overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-card to-accent/30 shadow-sm ring-1 ring-primary/15">
              <ResponsiveImageSlot
                desktopSrc={landingImagePaths.contrast.sweetDesktop}
                mobileSrc={landingImagePaths.contrast.sweetMobile}
                alt="More desirable sweet-spot used alternative"
                desktopMinHeight="min-h-[12rem] md:min-h-[14rem]"
                mobileMinHeight="min-h-[11rem] md:hidden"
              />
              <div className="p-6">
                <h3 className="font-heading text-xl text-foreground">
                  Sweet-spot used
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  More special on the road — with depreciation largely behind you.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function CategoryDesireSection() {
  return (
    <FadeIn>
      <section
        id="categories"
        className="scroll-mt-20 border-b border-border/50 bg-muted/25"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              Taste-first
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-foreground md:text-4xl">
              Built for the car you actually want
            </h2>
            <p className="mt-3 text-muted-foreground">
              Choose a lane — we hunt sweet-spot examples that fit your story.
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mockCategories.map((cat) => {
              const paths = categoryImagePaths(cat.slug);
              return (
                <article
                  key={cat.slug}
                  className="group overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="overflow-hidden">
                    <ResponsiveImageSlot
                      desktopSrc={paths.desktop}
                      mobileSrc={paths.mobile}
                      alt={`${cat.label} — editorial category slot`}
                      desktopMinHeight="min-h-[10rem] md:min-h-[11rem]"
                      mobileMinHeight="min-h-[9rem] md:hidden"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg text-foreground">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{cat.blurb}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function TeaserCtaSection() {
  return (
    <FadeIn>
      <section className="border-b border-border/50 bg-background">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-card via-background to-accent/25 px-6 py-12 shadow-sm md:px-14 md:py-16">
            <div
              className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-primary/10 blur-3xl"
              aria-hidden
            />
            <div className="relative mx-auto max-w-2xl text-center">
              <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
                Before you commit
              </p>
              <h2 className="mt-3 font-heading text-3xl tracking-tight text-foreground md:text-4xl">
                See a curated “buyers like you” preview
              </h2>
              <p className="mt-4 text-muted-foreground">
                A short discovery flow surfaces default vs. sweet-spot examples —
                tuned to your taste — so you can feel the opportunity before signup.
              </p>
              <Link
                href="/discovery"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-8 inline-flex h-11 px-8 text-base",
                )}
              >
                Start discovery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function FaqSection() {
  return (
    <FadeIn>
      <section id="faq" className="scroll-mt-20 border-b border-border/50 bg-muted/20">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <h2 className="text-center font-heading text-3xl tracking-tight text-foreground md:text-4xl">
            Questions, answered
          </h2>
          <div className="mt-10 space-y-3">
            {faqItems.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border/60 bg-card px-5 py-4 shadow-sm open:shadow-md"
              >
                <summary className="cursor-pointer list-none font-medium text-foreground [&::-webkit-details-marker]:hidden">
                  <span className="flex items-center justify-between gap-4">
                    {item.q}
                    <span className="text-primary transition group-open:rotate-45">+</span>
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function PricingSection() {
  return (
    <FadeIn>
      <section
        id="pricing"
        className="scroll-mt-20 border-b border-border/50 bg-background"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
          <div className="mx-auto max-w-xl text-center">
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              Trial
            </p>
            <h2 className="mt-3 font-heading text-3xl tracking-tight text-foreground md:text-4xl">
              7 days free. Cancel anytime.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Daily sweet-spot opportunities by email during your trial — built for
              buyers who want something better than the default.
            </p>
          </div>
          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-border/60 bg-card p-8 text-center shadow-sm">
            <p className="font-heading text-4xl text-foreground">7-day trial</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Then simple membership pricing — no dashboard required.
            </p>
            <Link
              href="/signup"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 inline-flex h-11 w-full max-w-xs justify-center text-base",
              )}
            >
              Start your free trial
            </Link>
            <p className="mt-4 text-xs text-muted-foreground">
              You’ll confirm preferences after signup. No browsing-heavy MVP.
            </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}

function FinalCtaSection() {
  return (
    <FadeIn>
      <section className="bg-gradient-to-b from-muted/30 to-background">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center md:px-8 md:py-20">
          <h2 className="font-heading text-3xl tracking-tight text-foreground md:text-4xl">
            Closer to the car you really want
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Tell us what excites you — we’ll chase the sweet spot locally and bring
            the best fits to your inbox.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/discovery"
              className={cn(buttonVariants({ size: "lg" }), "h-11 min-w-[12rem] px-8")}
            >
              Find my sweet-spot cars
            </Link>
            <Link
              href="/signup"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 min-w-[12rem] border-border/80 bg-background/80 px-8",
              )}
            >
              Start free trial
            </Link>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
