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
export { ThemeToggle } from "./components/theme-toggle";
export { UnifiedSearchBar } from "./components/unified-search-bar";
export { CrossEditionBadge } from "./components/cross-edition-badge";
export { DisclaimerBanner } from "./components/disclaimer-banner";
