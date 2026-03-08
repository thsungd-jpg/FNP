import type Stripe from "stripe";
import { getStripe } from "./stripe-client";
import { syncSubscription } from "./subscriptions";

// ---------------------------------------------------------------------------
// Webhook verification & event routing
// ---------------------------------------------------------------------------
export async function handleWebhookEvent(
  body: string | Buffer,
  signature: string
): Promise<{ received: true }> {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) throw new Error("Missing env: STRIPE_WEBHOOK_SECRET");

  const event = stripe.webhooks.constructEvent(body, signature, webhookSecret);

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      if (session.subscription) {
        const subscription = await stripe.subscriptions.retrieve(
          session.subscription as string
        );
        await syncSubscription(subscription);
      }
      break;
    }

    case "customer.subscription.updated":
    case "customer.subscription.deleted": {
      const subscription = event.data.object as Stripe.Subscription;
      await syncSubscription(subscription);
      break;
    }

    case "invoice.payment_failed": {
      // Subscription payment failed — could trigger email notification
      const invoice = event.data.object as Stripe.Invoice;
      console.warn(
        `[payments] Invoice payment failed: ${invoice.id}, customer: ${invoice.customer}`
      );
      break;
    }

    default:
      // Unhandled event type — safe to ignore
      break;
  }

  return { received: true };
}
