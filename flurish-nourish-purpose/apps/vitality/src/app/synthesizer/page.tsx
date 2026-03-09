import type { Metadata } from "next";
import dynamic from "next/dynamic";

const SynthesizerClient = dynamic(() => import("./synthesizer-client"), {
  loading: () => (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "Vitality Synthesizer",
  description:
    "Combine chronotype, fasting protocol, and pH goals to generate a personalized circadian-optimized protocol.",
};

export default function SynthesizerPage() {
  return <SynthesizerClient />;
}
