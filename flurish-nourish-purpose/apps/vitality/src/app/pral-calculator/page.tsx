import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Breadcrumbs } from "@fnp/ui";

const PralClient = dynamic(() => import("./pral-client"), {
  loading: () => (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  ),
});

export const metadata: Metadata = {
  title: "PRAL Calculator",
  description:
    "Calculate the potential renal acid load (PRAL) of your meals and track daily acid-alkaline balance.",
};

export default function PralCalculatorPage() {
  return (
    <div className="flex-1">
      <div className="max-w-7xl mx-auto px-6 pt-8">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "PRAL Calculator" }]} />
      </div>
      <PralClient />
    </div>
  );
}
