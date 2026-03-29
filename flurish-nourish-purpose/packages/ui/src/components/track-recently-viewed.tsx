"use client";

import { useEffect } from "react";
import { useRecentlyViewed } from "../hooks/use-recently-viewed";

interface TrackRecentlyViewedProps {
  slug: string;
  name: string;
  edition: "herbal" | "cosmetology" | "vitality";
  href: string;
}

/**
 * Drop this component into any detail page to record the item
 * in the recently-viewed list. Renders nothing visible.
 */
export function TrackRecentlyViewed({ slug, name, edition, href }: TrackRecentlyViewedProps) {
  const { addItem } = useRecentlyViewed();

  useEffect(() => {
    addItem({ slug, name, edition, href });
  }, [slug, name, edition, href, addItem]);

  return null;
}
