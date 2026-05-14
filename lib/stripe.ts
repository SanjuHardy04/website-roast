import Stripe from 'stripe';

let stripeClient: Stripe | null = null;

export const getStripe = () => {
  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY || 'dummy_key', {
      apiVersion: '2026-04-22.dahlia' as any,
    });
  }
  return stripeClient!;
};
