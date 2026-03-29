import type { Metadata } from "next";
import { Pacifico, Inter, Outfit } from "next/font/google";
import "@fnp/ui/globals.css";
import { DisclaimerBanner, ViewModeProvider, ViewModeToggle, ScrollProgress } from "@fnp/ui";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-logo",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-heading",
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

const siteUrl = process.env.NEXT_PUBLIC_HERBAL_URL ?? "http://localhost:3000";

const herbalLinks = [
  { label: "Home", href: "/" },
  { label: "Ingredients", href: "/ingredients" },
  { label: "Produce", href: "/produce" },
  { label: "Synthesizer", href: "/synthesizer", type: "tool" as const },
  { label: "Recipes", href: "/recipes" },
  { label: "What If", href: "/what-if" },
  { label: "Collections", href: "/collections", type: "protected" as const },
  { label: "Methodology", href: "/methodology" },
  { label: "Contribute", href: "/contribute" },
  { label: "Pro", href: "/billing", type: "protected" as const },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Flurish Nourish Purpose — Nature's Intelligence, Encyclopedized",
    template: "%s | FNP Herbal",
  },
  description:
    "A living botanical encyclopedia exploring the science, tradition, and potential of herbs, roots, and plant-based ingredients through the lens of pH balance and alkaline methodology.",
  keywords: [
    "herbal encyclopedia",
    "alkaline herbs",
    "Dr. Sebi",
    "ethnobotany",
    "plant medicine",
    "pH balance",
    "holistic health",
    "botanical intelligence",
  ],
  authors: [{ name: "Flurish Nourish Purpose" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "FNP Herbal",
    title: "Flurish Nourish Purpose — Nature's Intelligence, Encyclopedized",
    description:
      "Explore 900+ ingredients through the lens of pH science, alkaline methodology, and global healing traditions.",
    images: [{ url: "/og/herbal.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FNP Herbal",
    description: "Nature's Intelligence, Encyclopedized",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${pacifico.variable} ${inter.variable} ${outfit.variable}`} suppressHydrationWarning>
      <body className="theme-herbal font-body antialiased selection:bg-herbal-200 selection:text-herbal-900">
        <ThemeProviderWrapper>
          <ViewModeProvider edition="herbal">
            <WebVitals />
            <ScrollProgress />
            <div className="relative min-h-screen flex flex-col">
              <ActiveEditionNavigation
                activeEdition="herbal"
                editionLinks={editionLinks}
                links={herbalLinks}
                themeToggleSlot={<NavThemeToggle />}
                viewModeSlot={<ViewModeToggle />}
                searchSlot={<NavSearch />}
              />
              <PageTransition>{children}</PageTransition>
              <DisclaimerBanner edition="herbal" />
            </div>
          </ViewModeProvider>
        </ThemeProviderWrapper>
      </body>
    </html>
  );
}
