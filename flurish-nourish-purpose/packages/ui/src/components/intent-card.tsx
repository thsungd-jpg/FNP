"use client";

import * as React from "react";
import { cn } from "../index";
import { cva, type VariantProps } from "class-variance-authority";

const intentCardVariants = cva(
  "group relative flex flex-col gap-3 rounded-2xl border p-6 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
  {
    variants: {
      edition: {
        herbal:
          "border-border/60 bg-card hover:border-primary/40 hover:shadow-md dark:hover:border-primary/30",
        cosmetology:
          "border-border/60 bg-card hover:border-primary/40 hover:shadow-md dark:hover:border-primary/30",
        vitality:
          "border-border/60 bg-card hover:border-primary/40 hover:shadow-md dark:hover:border-primary/30",
      },
      size: {
        default: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      edition: "herbal",
      size: "default",
    },
  }
);

export interface IntentCardProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof intentCardVariants> {
  /** Pre-rendered icon element */
  icon?: React.ReactNode;
  /** Card title */
  title: string;
  /** Short description */
  description: string;
  /** CTA label */
  cta?: string;
}

const IntentCard = React.forwardRef<HTMLAnchorElement, IntentCardProps>(
  ({ className, edition, size, icon: Icon, title, description, cta, href, ...props }, ref) => {
    return (
      <a
        ref={ref}
        href={href}
        className={cn(
          intentCardVariants({ edition, size }),
          "no-underline cursor-pointer",
          className
        )}
        {...props}
      >
        {Icon && (
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary/15">
            {Icon}
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <h3
            className="text-lg font-semibold leading-snug tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        {cta && (
          <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors group-hover:text-primary/80">
            {cta}
            <svg
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                clipRule="evenodd"
              />
            </svg>
          </span>
        )}
      </a>
    );
  }
);
IntentCard.displayName = "IntentCard";

export { IntentCard, intentCardVariants };
