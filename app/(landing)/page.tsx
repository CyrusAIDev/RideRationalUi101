import { LandingContent } from "@/app/components/landing/landing-content";
import { LandingFooter } from "@/app/components/landing/landing-footer";
import { LandingHeader } from "@/app/components/landing/landing-header";
import { getApiMode } from "@/lib/env";

export default function HomePage() {
  const mode = getApiMode();

  return (
    <>
      <LandingHeader />
      <LandingContent />
      <LandingFooter apiMode={mode} />
    </>
  );
}
