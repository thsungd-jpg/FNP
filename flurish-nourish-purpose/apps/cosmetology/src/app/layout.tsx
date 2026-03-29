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

const siteUrl = process.env.NEXT_PUBLIC_COSMETOLOGY_URL ?? "http://localhost:3001";

const cosmetologyLinks = [
  { label: "Home", href: "/" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Formulator", href: "/formulator", type: "tool" as const },
  { label: "Concern Database", href: "/concern-database" },
  { label: "Skin Intelligence", href: "/skin-intelligence" },
  { label: "Hair Intelligence", href: "/hair-intelligence" },
  { label: "Rituals", href: "/rituals" },
  { label: "Collections", href: "/collections", type: "protected" as const },
  { label: "Contribute", href: "/contribute" },
  { label: "Pro", href: "/billing", type: "protected" as const },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "FNP Cosmetology — Know What Touches Your Skin",
    template: "%s | FNP Cosmetology",
  },
  description:
    "An ingredient intelligence platform for natural beauty — empowering consumers and formulators with scientific insight into plant-based cosmetic ingredients, formulation chemistry, and cultural beauty traditions.",
  keywords: [
    "cosmetic ingredients",
    "natural beauty",
    "INCI",
    "formulation",
    "comedogenic rating",
    "clean beauty",
    "skin care science",
    "hair care",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "FNP Cosmetology",
    title: "FNP Cosmetology — Know What Touches Your Skin",
    description:
      "Decode cosmetic ingredients. Build informed formulations. Honor cultural beauty traditions.",
    images: [{ url: "/og/cosmetology.png", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={pacifico.variable} suppressHydrationWarning>
      <body className="theme-cosmetology font-body antialiased">
        <ThemeProviderWrapper>
          <ViewModeProvider edition="cosmetology">
            <WebVitals />
            <ScrollProgress />
            <div className="relative min-h-screen flex flex-col">
              <ActiveEditionNavigation
                activeEdition="cosmetology"
                editionLinks={editionLinks}
                links={cosmetologyLinks}
                themeToggleSlot={<NavThemeToggle />}
                viewModeSlot={<ViewModeToggle />}
                searchSlot={<NavSearch />}
              />
              <PageTransition>{children}</PageTransition>
              <DisclaimerBanner edition="cosmetology" />
            </div>
          </ViewModeProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
