import type { Metadata } from "next";
import { Pacifico } from "next/font/google";
import "@fnp/ui/globals.css";
import { DisclaimerBanner, ViewModeProvider, ViewModeToggle, ScrollProgress } from "@fnp/ui";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-logo",
});
import { PageTransition } from "../components/page-transition";
import { ActiveEditionNavigation } from "../components/active-edition-navigation";
import { ThemeProviderWrapper } from "../components/theme-provider";
import { NavThemeToggle } from "../components/nav-theme-toggle";
import { NavSearch } from "../components/nav-search";
import { WebVitals } from "../components/web-vitals";

const editionLinks = [
  {
    edition: "herbal" as const,
    href: process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000",
  },
  {
    edition: "cosmetology" as const,
    href: process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001",
  },
  {
    edition: "vitality" as const,
    href: process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002",
  },
];

const siteUrl = process.env.NEXT_PUBLIC_VITALITY_URL ?? "http://localhost:3002";

const vitalityLinks = [
  { label: "Home", href: "/" },
  { label: "Encyclopedia", href: "/encyclopedia" },
  { label: "Circadian Atlas", href: "/circadian-atlas", type: "tool" as const },
  { label: "Fasting", href: "/fasting-protocol", type: "tool" as const },
  { label: "PRAL Calculator", href: "/pral-calculator", type: "tool" as const },
  { label: "Synthesizer", href: "/synthesizer", type: "tool" as const },
  { label: "Evidence", href: "/evidence-framework" },
  { label: "Contribute", href: "/contribute" },
  { label: "Pro", href: "/billing", type: "protected" as const },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FNP Vitality — Understand Your Body's Deepest Rhythms",
    template: "%s | FNP Vitality",
  },
  description:
    "An intelligence platform exploring the science of water, pH, autophagy, fasting, and circadian biology — turning complex physiological research into actionable personal protocols.",
  keywords: [
    "circadian biology",
    "intermittent fasting",
    "autophagy",
    "pH balance",
    "PRAL",
    "chronotype",
    "longevity science",
    "circadian atlas",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "FNP Vitality",
    title: "FNP Vitality — Understand Your Body's Deepest Rhythms",
    description:
      "Circadian biology, fasting science, pH homeostasis, and autophagy — mapped to your personal biology.",
    images: [{ url: "/og/vitality.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={pacifico.variable} suppressHydrationWarning>
      <body className="theme-vitality font-body antialiased">
        <ThemeProviderWrapper>
          <ViewModeProvider edition="vitality">
            <WebVitals />
            <ScrollProgress />
            <div className="relative min-h-screen flex flex-col">
              <ActiveEditionNavigation activeEdition="vitality" editionLinks={editionLinks} links={vitalityLinks} themeToggleSlot={<NavThemeToggle />} viewModeSlot={<ViewModeToggle />} searchSlot={<NavSearch />} />
              <PageTransition>{children}</PageTransition>
              <DisclaimerBanner edition="vitality" />
            </div>
          </ViewModeProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
