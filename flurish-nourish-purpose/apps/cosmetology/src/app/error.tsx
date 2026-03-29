"use client";

import { useEffect } from "react";
import { Button } from "@fnp/ui";
import { Sparkles } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[FNP Cosmetology] Unhandled error");
  }, [error]);

  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4"><Sparkles className="size-14 mx-auto text-plum-600 dark:text-plum-400" /></div>
      <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">
        Something went wrong
      </h1>
      <p className="mb-6 max-w-md text-muted-foreground">
        An unexpected error occurred. Our formulation systems are recalibrating.
      </p>
      <Button onClick={reset} variant="default">
        Try again
      </Button>
    </main>
  );
}
