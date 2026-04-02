import type { ReactNode } from "react";

/** Marketing shell — keep airy, image-forward, minimal chrome. */
export default function LandingGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  return <div className="flex min-h-full flex-1 flex-col">{children}</div>;
}
