import * as React from "react";
import { cn } from "../index";
import { Skeleton } from "./skeleton";

/* -------------------------------------------------------------------------- */
/* Pulse block helper                                                         */
/* -------------------------------------------------------------------------- */

function Block({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <Skeleton className={cn("rounded-lg", className)} {...props} />;
}

/* -------------------------------------------------------------------------- */
/* Home page skeleton                                                         */
/* -------------------------------------------------------------------------- */

function HomePageSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-10 p-6 md:p-10", className)}>
      {/* Hero area */}
      <div className="space-y-4">
        <Block className="mx-auto h-8 w-2/3 max-w-md" />
        <Block className="mx-auto h-4 w-1/2 max-w-sm" />
      </div>
      {/* Intent cards grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border/40 p-6">
            <Block className="h-10 w-10 rounded-xl" />
            <Block className="h-5 w-3/4" />
            <Block className="h-3 w-full" />
            <Block className="h-3 w-2/3" />
          </div>
        ))}
      </div>
      {/* Curated section */}
      <div className="space-y-4">
        <Block className="h-6 w-48" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Block key={i} className="h-36 rounded-2xl" />
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Catalog / grid skeleton                                                    */
/* -------------------------------------------------------------------------- */

function CatalogSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-6 p-6 md:p-10", className)}>
      <Block className="h-7 w-48" />
      {/* Filter bar */}
      <div className="flex gap-3">
        <Block className="h-9 w-60 rounded-lg" />
        <Block className="h-9 w-32 rounded-lg" />
      </div>
      {/* Grid */}
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="space-y-3 rounded-2xl border border-border/40 p-4">
            <Block className="aspect-square w-full rounded-xl" />
            <Block className="h-4 w-3/4" />
            <Block className="h-3 w-1/2" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Detail page skeleton                                                       */
/* -------------------------------------------------------------------------- */

function DetailSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-8 p-6 md:p-10", className)}>
      {/* Breadcrumb */}
      <div className="flex gap-2">
        <Block className="h-4 w-16" />
        <Block className="h-4 w-4" />
        <Block className="h-4 w-24" />
        <Block className="h-4 w-4" />
        <Block className="h-4 w-32" />
      </div>
      {/* Hero */}
      <div className="flex flex-col gap-6 md:flex-row">
        <Block className="h-64 w-full rounded-2xl md:w-72 shrink-0" />
        <div className="flex-1 space-y-4">
          <Block className="h-8 w-2/3" />
          <Block className="h-4 w-full" />
          <Block className="h-4 w-5/6" />
          <Block className="h-4 w-3/4" />
          {/* Cross-edition banner placeholder */}
          <Block className="h-16 w-full rounded-xl" />
        </div>
      </div>
      {/* Content sections */}
      <div className="space-y-4">
        <Block className="h-6 w-40" />
        <Block className="h-4 w-full" />
        <Block className="h-4 w-full" />
        <Block className="h-4 w-4/5" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Tool workspace skeleton                                                    */
/* -------------------------------------------------------------------------- */

function ToolSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("space-y-6 p-6 md:p-10", className)}>
      {/* Title & description */}
      <div className="space-y-2">
        <Block className="h-8 w-64" />
        <Block className="h-4 w-96 max-w-full" />
      </div>
      {/* Split layout */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* Main workspace */}
        <div className="space-y-4 rounded-2xl border border-border/40 p-6">
          <Block className="h-10 w-full rounded-lg" />
          <Block className="h-10 w-full rounded-lg" />
          <Block className="h-40 w-full rounded-xl" />
        </div>
        {/* Sidebar controls */}
        <div className="space-y-4 rounded-2xl border border-border/40 p-6">
          <Block className="h-5 w-32" />
          <Block className="h-9 w-full rounded-lg" />
          <Block className="h-9 w-full rounded-lg" />
          <Block className="h-9 w-full rounded-lg" />
          <Block className="mt-4 h-10 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Encyclopedia / article skeleton                                            */
/* -------------------------------------------------------------------------- */

function ArticleSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("mx-auto max-w-3xl space-y-6 p-6 md:p-10", className)}>
      {/* Breadcrumb */}
      <div className="flex gap-2">
        <Block className="h-4 w-16" />
        <Block className="h-4 w-4" />
        <Block className="h-4 w-28" />
      </div>
      {/* Title */}
      <Block className="h-9 w-3/4" />
      {/* Metadata */}
      <div className="flex gap-3">
        <Block className="h-5 w-20 rounded-full" />
        <Block className="h-5 w-20 rounded-full" />
      </div>
      {/* Paragraphs */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="space-y-2">
          <Block className="h-4 w-full" />
          <Block className="h-4 w-full" />
          <Block className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  );
}

export {
  HomePageSkeleton,
  CatalogSkeleton,
  DetailSkeleton,
  ToolSkeleton,
  ArticleSkeleton,
};
