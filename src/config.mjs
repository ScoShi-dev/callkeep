// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE, then run:  node build.mjs
// Every page, schema, sitemap and llms.txt is generated from it.
// Leave any integration "" and the site falls back gracefully.
// ─────────────────────────────────────────────────────────────
export const config = {
  brand: 'Callkeep',
  tagline: 'Missed-call text-back and AI receptionist for home service businesses',
  siteUrl: 'https://callkeep.co',          // ← your real domain, no trailing slash
  email: 'hello@callkeep.co',              // ← inbox that receives leads
  salesPhone: '',                          // ← e.g. '+15125550100' (your business line)
  demoPhone: '',                           // ← AI receptionist demo number, e.g. '+15125550199'
  bookingUrl: '',                          // ← Calendly / GHL calendar link (optional)
  formEndpoint: '',                        // ← Formspree / GHL webhook URL. Empty = email fallback
  cfAnalyticsToken: '',                    // ← Cloudflare Web Analytics token (free, cookieless)
  serviceArea: 'United States',
  founded: '2026',
  social: [],                              // ← ['https://www.linkedin.com/company/…', 'https://x.com/…']

  // Stripe Payment Links (optional). Empty = button goes to /start/?plan=…
  stripe: { starter: '', growth: '', pro: '' },

  plans: [
    {
      id: 'starter', name: 'Starter', price: 297,
      blurb: 'Never lose a caller to voicemail again.',
      features: [
        'Instant text-back on every missed call',
        'Two-way texting from one simple inbox',
        'Automatic Google review requests',
        'Works on your existing number',
      ],
    },
    {
      id: 'growth', name: 'Growth', price: 597, featured: true,
      blurb: 'A receptionist that answers 24/7 and books the job.',
      features: [
        'Everything in Starter',
        '24/7 AI receptionist that answers live',
        'Qualifies, quotes your call-out fee, books',
        'Emergency calls forwarded to your cell',
        'Monthly “jobs recovered” report',
      ],
    },
    {
      id: 'pro', name: 'Pro', price: 997,
      blurb: 'Your whole front desk, handled.',
      features: [
        'Everything in Growth',
        'Google Business Profile managed weekly',
        'Review replies written for you',
        'Website speed & health monitoring',
        'Priority same-day changes',
      ],
    },
  ],
  setupFee: 497,
  foundingSpots: 5,           // setup fee waived for the first N clients
  trialDays: 14,
};
