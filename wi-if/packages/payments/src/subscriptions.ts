import type Stripe from "stripe";
import { getStripe, getPlanByPriceId, type PlanTier } from "./stripe-client";
import { createServiceClient } from "@wi-if/database";

// ---------------------------------------------------------------------------
// Create Stripe Checkout Session
// ---------------------------------------------------------------------------
export async function createCheckoutSession(opts: {
  userId: string;
  email: string;
  priceId: string;
  successUrl: string;
  cancelUrl: string;
}): Promise<{ url: string }> {
  const stripe = getStripe();

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    customer_email: opts.email,
    line_items: [{ price: opts.priceId, quantity: 1 }],
    success_url: opts.successUrl,
    cancel_url: opts.cancelUrl,
    metadata: { user_id: opts.userId },
    subscription_data: {
      metadata: { user_id: opts.userId },
    },
  });

  if (!session.url) throw new Error("Stripe did not return a checkout URL");
  return { url: session.url };
}

// ---------------------------------------------------------------------------
// Create Billing Portal Session (manage subscription)
// ---------------------------------------------------------------------------
export async function createPortalSession(opts: {
  customerId: string;
  returnUrl: string;
}): Promise<{ url: string }> {
  const stripe = getStripe();

  const session = await stripe.billingPortal.sessions.create({
    customer: opts.customerId,
    return_url: opts.returnUrl,
  });

  return { url: session.url };
}

// ---------------------------------------------------------------------------
// Sync subscription status to database
// ---------------------------------------------------------------------------
export async function syncSubscription(subscription: Stripe.Subscription) {
  const userId = subscription.metadata.user_id;
  if (!userId) return;

  const priceId =
    subscription.items.data[0]?.price?.id ?? "";
  const plan = getPlanByPriceId(priceId);
  const role: PlanTier = plan?.tier ?? "free";

  const supabase = createServiceClient();
  await supabase
    .from("users")
    .update({
      role,
      stripe_customer_id: subscription.customer as string,
      stripe_subscription_id: subscription.id,
      subscription_status: subscription.status,
      subscription_price_id: priceId,
      subscription_current_period_end: new Date(
        subscription.current_period_end * 1000
      ).toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId);
}

// ---------------------------------------------------------------------------
// Get customer's active subscription
// ---------------------------------------------------------------------------
export async function getActiveSubscription(customerId: string) {
  const stripe = getStripe();
  const subscriptions = await stripe.subscriptions.list({
    customer: customerId,
    status: "active",
    limit: 1,
  });
  return subscriptions.data[0] ?? null;
}
