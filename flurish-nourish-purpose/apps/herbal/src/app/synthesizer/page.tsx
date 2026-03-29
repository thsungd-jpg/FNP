import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Breadcrumbs } from "@fnp/ui";
import { ingredients } from "../../data/ingredients";

const SynthesizerWorkbench = dynamic(
  () =>
    import("../../components/synthesizer/synthesizer-workbench").then(
      (m) => m.SynthesizerWorkbench
    ),
  {
    loading: () => (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    ),
  }
);

export const metadata: Metadata = {
  title: "Synthesizer",
  description:
    "Combine 2–6 ingredients and receive AI-generated remedies, recipes, synergy analyses, and contraindication warnings.",
};

export default function SynthesizerPage() {
  return (
    <main className="flex-1 px-6 py-10 max-w-7xl mx-auto w-full">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Synthesizer" }]} className="mb-6" />
      {/* Header */}
      <div className="text-center mb-12 space-y-3">
        <h1 className="font-heading text-4xl md:text-5xl font-bold text-herbal-800">
          ⚗️ Synthesizer
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Select 2–6 ingredients to generate synergy analyses, remedy protocols,
          and AI-powered insights grounded in tradition and science.
        </p>
      </div>

      <SynthesizerWorkbench ingredients={ingredients} />
    </main>
  );
}
