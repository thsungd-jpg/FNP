import Link from "next/link";
import { Button } from "@fnp/ui";
import { Microscope } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-4"><Microscope className="size-14 mx-auto text-navy-600 dark:text-navy-400" /></div>
      <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">
        Page not found
      </h1>
      <p className="mb-6 max-w-md text-muted-foreground">
        This pathway doesn&apos;t exist. Perhaps you were looking for the
        encyclopedia or circadian atlas?
      </p>
      <div className="flex gap-3">
        <Button asChild variant="default">
          <Link href="/">Return home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/encyclopedia">Browse encyclopedia</Link>
        </Button>
      </div>
    </main>
  );
}
