import Stripe from "stripe";

let _stripe: Stripe | null = null;

export function getStripe(): Stripe {
  if (!_stripe) {
    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) throw new Error("Missing env: STRIPE_SECRET_KEY");
    _stripe = new Stripe(key, { apiVersion: "2023-10-16" });
  }
  return _stripe;
}

// ---------------------------------------------------------------------------
// Plan definitions
// ---------------------------------------------------------------------------
export type PlanTier = "free" | "pro" | "practitioner";

export interface PlanConfig {
  tier: PlanTier;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  stripePriceIdMonthly: string | null;
  stripePriceIdYearly: string | null;
  features: string[];
  limits: {
    collections: number;
    aiCallsPerDay: number;
    pdfExports: boolean;
    apiAccess: boolean;
    communitySubmit: boolean;
    prioritySupport: boolean;
  };
}

export const plans: Record<PlanTier, PlanConfig> = {
  free: {
    tier: "free",
    name: "Free",
    description: "Explore ingredients and basic synthesis",
    priceMonthly: 0,
    priceYearly: 0,
    stripePriceIdMonthly: null,
    stripePriceIdYearly: null,
    features: [
      "Browse all ingredients",
      "5 collections",
      "10 AI syntheses per day",
      "Community read access",
    ],
    limits: {
      collections: 5,
      aiCallsPerDay: 10,
      pdfExports: false,
      apiAccess: false,
      communitySubmit: false,
      prioritySupport: false,
    },
  },
  pro: {
    tier: "pro",
    name: "Pro",
    description: "Full access for enthusiasts and self-formulators",
    priceMonthly: 12,
    priceYearly: 108,
    stripePriceIdMonthly: process.env.STRIPE_PRO_MONTHLY_PRICE_ID ?? "",
    stripePriceIdYearly: process.env.STRIPE_PRO_YEARLY_PRICE_ID ?? "",
    features: [
      "Everything in Free",
      "50 collections",
      "100 AI syntheses per day",
      "PDF exports",
      "Advanced filters & sorting",
      "Dark mode themes",
    ],
    limits: {
      collections: 50,
      aiCallsPerDay: 100,
      pdfExports: true,
      apiAccess: false,
      communitySubmit: true,
      prioritySupport: false,
    },
  },
  practitioner: {
    tier: "practitioner",
    name: "Practitioner",
    description: "Professional tools for herbalists, estheticians, and researchers",
    priceMonthly: 29,
    priceYearly: 264,
    stripePriceIdMonthly: process.env.STRIPE_PRACTITIONER_MONTHLY_PRICE_ID ?? "",
    stripePriceIdYearly: process.env.STRIPE_PRACTITIONER_YEARLY_PRICE_ID ?? "",
    features: [
      "Everything in Pro",
      "Unlimited collections",
      "Unlimited AI syntheses",
      "API access",
      "Priority support",
      "Practitioner badge",
      "Community editorial submissions",
      "Branded PDF exports",
    ],
    limits: {
      collections: Infinity,
      aiCallsPerDay: Infinity,
      pdfExports: true,
      apiAccess: true,
      communitySubmit: true,
      prioritySupport: true,
    },
  },
};

export function getPlanByPriceId(priceId: string): PlanConfig | undefined {
  return Object.values(plans).find(
    (p) =>
      p.stripePriceIdMonthly === priceId || p.stripePriceIdYearly === priceId
  );
}
