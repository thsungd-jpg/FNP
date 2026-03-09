import type { Metadata } from "next";
import dynamic from "next/dynamic";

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
  return <FastingClient />;
}
