"use client";

import { EditionNavigation } from "@fnp/ui";
import { usePathname } from "next/navigation";

type EditionNavigationProps = React.ComponentProps<typeof EditionNavigation>;

export function ActiveEditionNavigation(props: EditionNavigationProps) {
  const pathname = usePathname() ?? "/";

  return <EditionNavigation {...props} activePathname={pathname} />;
}