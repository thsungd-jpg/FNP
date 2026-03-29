import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Breadcrumbs } from "@fnp/ui";

const FastingClient = dynamic(() => import("./fasting-client"), {
  loading: () => (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Fasting Protocol",
  description:
    "Track your intermittent fasting sessions with real-time progress, BHB estimation, and autophagy stage tracking.",
};

export default function FastingProtocolPage() {
  return (
    <div className="flex-1">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Fasting Protocol" }]} />
      </div>
      <FastingClient />
    </div>
  );
}
