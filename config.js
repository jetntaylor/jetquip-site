// Settings Jet (or Claude) fills in once Stripe is set up. Nothing here costs money.
export const CONFIG = {
  // Stripe Payment Link URLs, one per plan. Leave '' until Stripe is ready:
  // the paywall then shows a "checkout not connected yet" preview instead.
  stripeLinks: { week: '', month: '', quarter: '' },
  // Stripe customer portal link, where members cancel or change plans themselves.
  manageLink: '',
  supportEmail: 'support@example.com', // replace with the real support inbox before launch
  // Shows a yellow "draft" banner on lessons until a certified trainer has reviewed them.
  draft: true
};

// Prices. The weekly plan copies Dogo's tested pricing (Admiral Media study, Oct 2026).
// The 4-week and 12-week prices are our own choice, to be tested.
export const PLANS = [
  { id: 'week', name: '1-week plan', first: 4.99, firstLabel: 'first week', renew: 9.99, every: 'every week' },
  { id: 'month', name: '4-week plan', first: 14.99, firstLabel: 'first 4 weeks', renew: 29.99, every: 'every 4 weeks', badge: 'Recommended' },
  { id: 'quarter', name: '12-week plan', first: 29.99, firstLabel: 'first 12 weeks', renew: 59.99, every: 'every 12 weeks', badge: 'Lowest price per week' }
];
