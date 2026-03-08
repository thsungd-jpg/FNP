"use client";

import { useState } from "react";
import { plans, type PlanTier } from "@wi-if/payments";

const tierOrder: PlanTier[] = ["free", "pro", "practitioner"];

export default function BillingPage() {
  const [loading, setLoading] = useState<string | null>(null);
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const searchParams =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search)
      : null;
  const success = searchParams?.get("success") === "true";
  const canceled = searchParams?.get("canceled") === "true";

  async function handleSubscribe(priceId: string) {
    setLoading(priceId);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ priceId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setLoading(null);
    }
  }

  async function handleManage() {
    setLoading("portal");
    try {
      const res = await fetch("/api/billing/portal", { method: "POST" });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold tracking-tight">
        wi-if Pro Plans
      </h1>
      <p className="mt-2 text-muted-foreground">
        Unlock advanced features across all three editions.
      </p>

      {success && (
        <div className="mt-4 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800 dark:border-green-700 dark:bg-green-950 dark:text-green-200">
          Subscription activated! Welcome to wi-if Pro.
        </div>
      )}
      {canceled && (
        <div className="mt-4 rounded-lg border border-amber-300 bg-amber-50 p-4 text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
          Checkout was canceled. You can try again anytime.
        </div>
      )}

      {/* Billing toggle */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          onClick={() => setBilling("monthly")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            billing === "monthly"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setBilling("yearly")}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
            billing === "yearly"
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground hover:bg-muted/80"
          }`}
        >
          Yearly <span className="ml-1 text-xs opacity-75">Save 25%</span>
        </button>
      </div>

      {/* Plan cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {tierOrder.map((tier) => {
          const plan = plans[tier];
          const price =
            billing === "monthly" ? plan.priceMonthly : plan.priceYearly / 12;
          const priceId =
            billing === "monthly"
              ? plan.stripePriceIdMonthly
              : plan.stripePriceIdYearly;
          const isFree = tier === "free";

          return (
            <div
              key={tier}
              className={`relative flex flex-col rounded-2xl border p-6 ${
                tier === "pro"
                  ? "border-primary shadow-lg shadow-primary/10"
                  : "border-border"
              }`}
            >
              {tier === "pro" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                  Most Popular
                </div>
              )}

              <h2 className="font-serif text-xl font-bold">{plan.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {plan.description}
              </p>

              <div className="mt-4">
                <span className="text-3xl font-bold">
                  ${Math.round(price)}
                </span>
                {!isFree && (
                  <span className="text-sm text-muted-foreground">/mo</span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-2">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm">
                    <span className="mt-0.5 text-green-600">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                {isFree ? (
                  <div className="rounded-lg bg-muted py-2 text-center text-sm text-muted-foreground">
                    Current Plan
                  </div>
                ) : (
                  <button
                    onClick={() => priceId && handleSubscribe(priceId)}
                    disabled={!!loading || !priceId}
                    className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
                  >
                    {loading === priceId ? "Redirecting…" : `Upgrade to ${plan.name}`}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Manage existing subscription */}
      <div className="mt-12 text-center">
        <button
          onClick={handleManage}
          disabled={loading === "portal"}
          className="text-sm text-muted-foreground underline hover:text-foreground"
        >
          {loading === "portal"
            ? "Opening billing portal…"
            : "Manage existing subscription"}
        </button>
      </div>
    </div>
  );
}
