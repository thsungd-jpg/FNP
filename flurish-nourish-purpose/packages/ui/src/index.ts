import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with conflict resolution.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ---------------------------------------------------------------------------
// Re-export components
// ---------------------------------------------------------------------------
export { Button } from "./components/button";
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "./components/card";
export { Badge } from "./components/badge";
export { Input } from "./components/input";
export { Skeleton } from "./components/skeleton";
export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./components/dialog";
export {
  Sheet,
  SheetPortal,
  SheetOverlay,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "./components/sheet";
export { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/tabs";
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "./components/tooltip";
export { ScrollArea, ScrollBar } from "./components/scroll-area";
export { EditionNavigation } from "./components/navigation";
export type { NavLink, NavLinkType, EditionLink, NavigationEdition } from "./components/navigation";
export { ThemeToggle } from "./components/theme-toggle";
export { ViewModeProvider, ViewModeToggle, useViewMode, type ViewMode } from "./components/view-mode";
export { UnifiedSearchBar } from "./components/unified-search-bar";
export { CrossEditionBadge } from "./components/cross-edition-badge";
export { CrossEditionBanner } from "./components/cross-edition-banner";
export type { CrossEditionBannerProps } from "./components/cross-edition-banner";
export { CrossEditionSpotlight } from "./components/cross-edition-spotlight";
export type { CrossEditionSpotlightProps, SpotlightEdition } from "./components/cross-edition-spotlight";

// Hooks
export { useLocalStorage } from "./hooks/use-local-storage";
export { useRecentlyViewed } from "./hooks/use-recently-viewed";
export type { RecentItem } from "./hooks/use-recently-viewed";
export { DisclaimerBanner } from "./components/disclaimer-banner";
export { ContentRailLayout } from "./components/content-rail-layout";
export { IntentCard, intentCardVariants } from "./components/intent-card";
export type { IntentCardProps } from "./components/intent-card";
export { Breadcrumbs } from "./components/breadcrumbs";
export type { BreadcrumbItem, BreadcrumbsProps } from "./components/breadcrumbs";
export { MotionPage, MotionSection } from "./components/motion-page";
export { ScrollProgress } from "./components/scroll-progress";
export {
  HomePageSkeleton,
  CatalogSkeleton,
  DetailSkeleton,
  ToolSkeleton,
  ArticleSkeleton,
} from "./components/skeletons";
export { LeafShape } from "./components/leaf-shape";
export type { LeafShapeProps, LeafVariant, LeafSize } from "./components/leaf-shape";
export { BranchPath } from "./components/branch-path";
export type { BranchPathProps } from "./components/branch-path";
export { TrackRecentlyViewed } from "./components/track-recently-viewed";
export { RecentlyViewedSection } from "./components/recently-viewed-section";
export { DiscoveryLane } from "./components/discovery-lane";
export type { DiscoveryItem, DiscoveryLaneProps } from "./components/discovery-lane";

// Icons (replaces emoji-based iconography)
export {
  CategoryIcon,
  SkinTypeIcon,
  HairTypeIcon,
  EditionIcon,
  PillarIcon,
  categoryIcons,
  skinTypeIcons,
  hairTypeIcons,
  editionIcons,
  pillarIcons,
  safetyTierIcons,
  circadianIcons,
  synthesizerSectionIcons,
  synthesizerOutputIcons,
  synthesizerTierIcons,
} from "./components/category-icons";
