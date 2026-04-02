import type { ReactNode } from "react";

export default function DiscoveryLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-full w-full max-w-2xl flex-1 flex-col px-6 py-12">
      {children}
    </div>
  );
}
