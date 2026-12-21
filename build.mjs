// Callkeep static site generator: zero dependencies.  Run: node build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config as C } from './src/config.mjs';
import { niches } from './src/content/niches.mjs';
import { answers } from './src/content/answers.mjs';
import { homeFaq } from './src/content/faq.mjs';
import { legal } from './src/content/legal.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const OUT = join(ROOT, process.env.OUT || 'dist');
// Optional sub-path hosting (e.g. GitHub Pages project site): BASE=/callkeep SITE_URL=https://user.github.io/callkeep node build.mjs
const BASE = (process.env.BASE || '').replace(/\/$/, '');
if (process.env.SITE_URL) C.siteUrl = process.env.SITE_URL.replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const INDEXNOW_KEY = '7c4e1a9b2f6d48e3a5b0c9d1e8f27a64';

// ── helpers ───────────────────────────────────────────────
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const url = p => C.siteUrl + p;
const tel = n => 'tel:' + n.replace(/[^+\d]/g, '');
const prettyPhone = n => { const d = n.replace(/\D/g, '').slice(-10); return d.length === 10 ? `(${d.slice(0,3)}) ${d.slice(3,6)}-${d.slice(6)}` : n; };
const pages = [];
const write = (path, html) => { const f = join(OUT, path); mkdirSync(dirname(f), { recursive: true }); if (BASE && path.endsWith('.html')) html = html.replace(/(href|src|action)="\/(?!\/)/g, `$1="${BASE}/`); writeFileSync(f, html); };
const ld = o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

const I = {
  check: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4.5 10.5l3.5 3.5 7.5-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  x: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  arrow: '<svg class="arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 005 5L14 13l5 2v3a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
  missed: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 7l6 6 4-4 6 6M19 9v6h-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8 3v4M16 3v4M4 10h16M9 15l2 2 4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const LOGO = `<svg class="logo__mark" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#141412"/><path d="M9.2 17.6a6 6 0 1 1 8.9 1.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/><path d="M15.2 19.6l3.1-.9.7 3.1" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20.6" cy="7.4" r="2.4" fill="#E2491D"/></svg>`;

// ── shared structured data ────────────────────────────────
const ORG = {
  '@type': 'Organization', '@id': url('/#org'), name: C.brand, url: url('/'), logo: url('/assets/logo-512.png'),
  email: C.email, description: C.tagline, foundingDate: C.founded, areaServed: C.serviceArea,
  ...(C.salesPhone ? { telephone: C.salesPhone } : {}), ...(C.social.length ? { sameAs: C.social } : {}),
  knowsAbout: ['missed call text back', 'AI receptionist', 'after-hours call answering', 'home service lead response', 'Google review generation'],
};
const SITE = { '@type': 'WebSite', '@id': url('/#site'), url: url('/'), name: C.brand, publisher: { '@id': url('/#org') } };
const crumbs = list => ({ '@type': 'BreadcrumbList', itemListElement: list.map(([n, p], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: url(p) })) });
const faqLd = qs => ({ '@type': 'FAQPage', mainEntity: qs.map(q => ({ '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: strip(q.a) } })) });
const serviceLd = (name, audience) => ({
  '@type': 'Service', '@id': url('/#service'), name, serviceType: 'Missed-call text-back and AI receptionist', provider: { '@id': url('/#org') },
  areaServed: C.serviceArea, audience: { '@type': 'BusinessAudience', name: audience },
  offers: C.plans.map(p => ({ '@type': 'Offer', name: `${C.brand} ${p.name}`, price: p.price, priceCurrency: 'USD', url: url('/#pricing'),
    priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', unitText: 'MONTH', billingDuration: 'P1M' } })),
});

// ── layout ────────────────────────────────────────────────
const head = ({ title, desc, path, schema = [], ogType = 'website' }) => {
  pages.push({ path, title, desc });
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url(path)}">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="theme-color" content="#F6F3EC">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(C.brand)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url(path)}">
<meta property="og:image" content="${url('/assets/og.png')}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/logo-512.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="text/plain" title="LLM summary" href="/llms.txt">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@500&display=swap">
<link rel="stylesheet" href="/assets/styles.css">${C.cfAnalyticsToken ? `\n<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${C.cfAnalyticsToken}"}'></script>` : ''}
${ld({ '@context': 'https://schema.org', '@graph': [ORG, SITE, ...schema] })}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="wrap nav__in">
  <a class="logo" href="/" aria-label="${esc(C.brand)} home">${LOGO}${esc(C.brand)}</a>
  <nav class="nav__links" aria-label="Primary">
    <a class="hide-m" href="/#how">How it works</a>
    <a class="hide-m" href="/#pricing">Pricing</a>
    <a class="hide-m" href="/#faq">FAQ</a>
    <a class="btn btn--sm" id="nav-cta" href="/start/">Get started</a>
  </nav>
</div></header>
<main id="main">`;
};

const foot = () => `</main>
<footer class="foot"><div class="wrap">
  <div class="foot__grid">
    <div>
      <a class="logo" href="/">${LOGO}${esc(C.brand)}</a>
      <p style="margin-top:16px;max-width:22em">${esc(C.tagline)}. Done-for-you setup on your existing number.</p>
      <p style="margin-top:14px"><a href="mailto:${C.email}">${C.email}</a>${C.salesPhone ? ` · <a href="${tel(C.salesPhone)}">${prettyPhone(C.salesPhone)}</a>` : ''}</p>
    </div>
    <div><h4>Trades</h4><ul>${niches.map(n => `<li><a href="/${n.slug}/">${esc(n.name)}</a></li>`).join('')}</ul></div>
    <div><h4>Answers</h4><ul>${answers.map(a => `<li><a href="/answers/${a.slug}/">${esc(a.short)}</a></li>`).join('')}</ul></div>
    <div><h4>Company</h4><ul>
      <li><a href="/#pricing">Pricing</a></li><li><a href="/start/">Get started</a></li>
      <li><a href="/privacy/">Privacy</a></li><li><a href="/terms/">Terms</a></li><li><a href="/sms-terms/">SMS terms</a></li>
    </ul></div>
  </div>
  <div class="foot__base"><span>© <span data-year>${TODAY.slice(0,4)}</span> ${esc(C.brand)}. All rights reserved.</span><span>Serving home service businesses across the ${esc(C.serviceArea)}.</span></div>
</div></footer>
<div class="mcta" aria-hidden="false">
  ${C.demoPhone ? `<a class="btn btn--ghost" href="${tel(C.demoPhone)}">${I.phone} Call demo</a>` : `<a class="btn btn--ghost" href="/#calc">Calculate loss</a>`}
  <a class="btn btn--accent" href="/start/">Get started</a>
</div>
<script>window.CK=${JSON.stringify({ email: C.email, formEndpoint: C.formEndpoint, bookingUrl: C.bookingUrl, stripe: C.stripe, plans: C.plans.map(({ id, price, featured }) => ({ id, price, featured })) })}</script>
<script src="/assets/main.js" defer></script>
</body></html>`;

// ── components ────────────────────────────────────────────
const demoCta = (ghost = true) => C.demoPhone
  ? `<a class="btn ${ghost ? 'btn--ghost' : ''}" id="demo-cta" href="${tel(C.demoPhone)}">${I.phone} Call our AI receptionist</a>`
  : `<a class="btn ${ghost ? 'btn--ghost' : ''}" id="demo-cta" href="/#calc">See what you're losing</a>`;

const assure = () => `<ul class="assure">
  <li>${I.check} 30-day money-back guarantee</li><li>${I.check} Keep your number</li><li>${I.check} We set it all up</li><li>${I.check} No contract</li>
</ul>`;

const phone = (biz, convo) => `<figure class="rv" aria-label="Example: a missed call answered by text and booked automatically">
  <div class="phone"><div class="phone__screen">
    <div class="phone__island"></div>
    <div class="phone__bar"><span>6:42</span><span>●●● ▮</span></div>
    <div class="phone__head"><div class="phone__avatar">${esc(biz[0])}</div><div class="phone__name">${esc(biz)}</div><div class="phone__sub">Text message</div></div>
    <div class="thread" aria-live="off">
      <span class="evt" data-wait="200">${I.missed} Missed call · 6:41 PM</span>
      ${convo.map(([who, text, wait]) => who === 'typing' ? `<span class="typing" data-wait="${wait || 600}"><i></i><i></i><i></i></span>`
        : who === 'ok' ? `<span class="evt evt--ok" data-wait="${wait || 900}">${I.cal} ${esc(text)}</span>`
        : `<p class="bub bub--${who}" data-wait="${wait || 1100}">${esc(text)}</p>`).join('\n      ')}
    </div>
  </div></div>
  <figcaption class="phone__caption">Real flow · replies in under 5 seconds</figcaption>
</figure>`;

// 100 calls → 34 answered, 10 call back later, 56 lost to a competitor
const dots = () => Array.from({ length: 100 }, (_, i) => `<i class="d ${i < 34 ? 'd--a' : i < 44 ? 'd--b' : 'd--g'}" style="--i:${i}"></i>`).join('');
const leak = () => `<section class="sec" aria-label="Where your calls go"><div class="wrap"><div class="leak rv">
  <div class="leak__head"><span class="label">Out of every 100 calls to an HVAC company</span><h2>56 jobs go to <span class="serif">someone else.</span></h2></div>
  <div class="leak__grid" role="img" aria-label="Of 100 calls, 34 are answered, 10 call back, 56 call a competitor">${dots()}</div>
  <ul class="leak__key">
    <li><i class="d d--a"></i><b class="num">34</b> answered</li>
    <li><i class="d d--b"></i><b class="num">10</b> call back later</li>
    <li><i class="d d--g"></i><b class="num">56</b> call your competitor</li>
  </ul>
  <p class="leak__src">Sources: <a href="https://reverbico.com/blog/home-services-call-answering-statistics/" rel="noopener">Invoca 2026</a> (34% of HVAC calls answered) · <a href="https://megawebvision.com/insights/missed-call-statistics" rel="noopener">CallRail 2025</a> (85% of missed callers don't call back)</p>
</div></div></section>`;

const stats = () => `<section class="sec--tight" aria-label="Why it matters"><div class="wrap"><div class="stats rv">
  <div class="stat"><div class="stat__n num">52<em>%</em></div><p>of calls to home service businesses are answered by a person. For HVAC it's just 34%.</p><cite>Invoca call benchmarks, Jul 2026 · <a href="https://reverbico.com/blog/home-services-call-answering-statistics/" rel="noopener">source</a></cite></div>
  <div class="stat"><div class="stat__n num">85<em>%</em></div><p>of callers who don't reach you won't call back. They call the next company on Google.</p><cite>CallRail, 2025 · <a href="https://megawebvision.com/insights/missed-call-statistics" rel="noopener">source</a></cite></div>
  <div class="stat"><div class="stat__n num">&lt;5<em>s</em></div><p>is how fast ${esc(C.brand)} texts a missed caller back: before they dial anyone else.</p><cite>${esc(C.brand)} platform</cite></div>
</div></div></section>`;

const calcBlock = (n = {}) => `<section class="sec" id="calc"><div class="wrap">
  <div class="sec__head rv"><span class="label">The math nobody does</span><h2>What are missed calls <span class="serif">really</span> costing you?</h2><p class="lede">Move the sliders. Most owners guess low. The number on the right is money that already called you and went to someone else.</p></div>
  <div class="calc rv">
    <div class="calc__in">
      <div class="field"><label for="c-calls">Missed calls per week <output id="v-calls" class="num">${n.calls || 8}</output></label><input id="c-calls" type="range" min="1" max="40" value="${n.calls || 8}"><small>After hours, on a job, on another line. Check your call log.</small></div>
      <div class="field"><label for="c-value">Average job value <output id="v-value" class="num">$${n.value || 450}</output></label><input id="c-value" type="range" min="100" max="${n.max || 5000}" step="50" value="${n.value || 450}"></div>
      <div class="field"><label for="c-close">Callers who'd have booked <output id="v-close" class="num">${n.close || 40}%</output></label><input id="c-close" type="range" min="10" max="80" step="5" value="${n.close || 40}"><small>People who call are ready to buy. 30–50% is typical.</small></div>
    </div>
    <div class="calc__out" aria-live="polite">
      <div><div class="calc__label">Walking out the door every month</div><div class="calc__big num" id="o-lost">$0</div></div>
      <div class="calc__rows">
        <div class="calc__row"><span>Per year</span><b class="num" id="o-year">$0</b></div>
        <div class="calc__row"><span>Recover just 1 in 4 of those</span><b class="num" id="o-back">$0</b></div>
        <div class="calc__row"><span>Growth plan pays for itself after</span><b class="num" id="o-even">1 job</b></div>
      </div>
      <a class="btn btn--accent btn--block" id="calc-cta" href="/start/">Stop the leak ${I.arrow}</a>
    </div>
  </div>
</div></section>`;

const HOW = {
  hvac: ['Sorry we missed you! What\'s going on with your system?', 'AC not cooling · Smyrna'],
  plumbing: ['Sorry we missed you! What\'s leaking?', 'Water heater leak · Decatur'],
  roofing: ['Sorry we missed you! Is this storm damage or a leak?', 'Roof leak · Marietta'],
  electrical: ['Sorry we missed you! What\'s going on with the power?', 'Breaker keeps tripping · Roswell'],
  'garage-door': ['Sorry we missed you! Is the door stuck open or closed?', 'Broken spring · Alpharetta'],
};
const how = (k = 'hvac') => `<section class="sec" id="how"><div class="wrap">
  <div class="sec__head rv"><span class="label">How it works</span><h2>You keep working. <span class="serif">We catch</span> every call.</h2></div>
  <ol class="flow rv">
    <li class="flow__step"><div class="flow__art"><div class="art-call"><span class="art-ring"></span><span class="art-ring art-ring--2"></span><span class="art-ico">${I.phone}</span></div><span class="pill pill--miss">${I.missed} Missed · 6:41 PM</span></div>
      <span class="flow__t num">0 sec</span><h3>You can't pick up</h3><p>Same number. Nothing changes for you.</p></li>
    <li class="flow__step"><div class="flow__art"><p class="bub bub--out art-bub">${esc(HOW[k][0])}</p><span class="pill">AI answers or texts back</span></div>
      <span class="flow__t num">&lt; 5 sec</span><h3>We answer instantly</h3><p>By voice or text, 24/7.</p></li>
    <li class="flow__step"><div class="flow__art"><div class="art-lead"><b>New job · Maria G.</b><span>${esc(HOW[k][1])}</span><span>Tue 8–10 AM</span></div><span class="pill pill--ok">${I.cal} Booked</span></div>
      <span class="flow__t num">~ 2 min</span><h3>You get the job</h3><p>Details texted to you. Emergencies ring through.</p></li>
  </ol>
</div></section>`;

const lane = (cls, title, nodes) => `<div class="lane lane--${cls} rv"><span class="lane__title">${title}</span><ol class="lane__track">${nodes.map(([t, s], i) => `<li class="node${i === nodes.length - 1 ? ' node--end' : ''}"><b>${t}</b>${s ? `<span>${s}</span>` : ''}</li>`).join('')}</ol></div>`;
const vs = () => `<section class="sec--tight"><div class="wrap">
  <div class="sec__head rv"><span class="label">The difference</span><h2>Same call. <span class="serif">Two endings.</span></h2></div>
  <div class="lanes">
    ${lane('before', 'Today', [['Call', '6:41 PM'], ['Voicemail', 'they hang up'], ['Next company', 'on Google'], ['$0', 'job lost']])}
    ${lane('after', `With ${esc(C.brand)}`, [['Call', '6:41 PM'], ['Answered', 'in 4 seconds'], ['Booked', 'Tue 8 AM'], ['+$450', 'job won']])}
  </div>
</div></section>`;

const planCta = p => C.stripe[p.id] ? C.stripe[p.id] : `/start/?plan=${p.id}`;
const pricing = () => `<section class="sec" id="pricing"><div class="wrap">
  <div class="sec__head rv"><span class="label">Pricing</span><h2>Flat monthly price. <span class="serif">No surprises.</span></h2><p class="lede">Every plan includes done-for-you setup, your existing number and a 30-day money-back guarantee. Month-to-month. Cancel any time with one email.</p></div>
  <div class="plans">
    ${C.plans.map(p => `<article class="plan ${p.featured ? 'plan--featured' : ''} rv">
      ${p.featured ? '<span class="plan__tag">Most popular</span>' : ''}
      <h3>${esc(p.name)}</h3><p class="plan__blurb">${esc(p.blurb)}</p>
      <div class="plan__price num"><sup>$</sup>${p.price}<small>/month</small></div>
      <p class="plan__setup"><s>$${C.setupFee} setup</s> · waived for our first ${C.foundingSpots} founding clients</p>
      <ul>${p.features.map(f => `<li>${I.check}<span>${esc(f)}</span></li>`).join('')}</ul>
      <a class="btn ${p.featured ? 'btn--accent' : 'btn--ghost'} btn--block" id="plan-${p.id}" href="${planCta(p)}">Get started ${I.arrow}</a>
    </article>`).join('\n')}
  </div>
  <div class="guarantee rv"><div class="guarantee__seal">${I.shield}</div><p><strong>The pays-for-itself guarantee.</strong> If ${esc(C.brand)} doesn't pay for itself in your first 30 days, we refund the month in full. One email, no questions asked.</p></div>
</div></section>`;

const faq = (qs, title = 'Questions owners ask before they start') => `<section class="sec" id="faq"><div class="wrap faq">
  <div class="rv"><span class="label">FAQ</span><h2 style="margin-top:18px">${title}</h2><p class="lede" style="margin-top:18px">Still unsure? ${C.demoPhone ? `Call our AI receptionist at <a href="${tel(C.demoPhone)}">${prettyPhone(C.demoPhone)}</a> and ask it anything.` : `Email <a href="mailto:${C.email}">${C.email}</a>. A human replies the same day.`}</p></div>
  <div class="rv">${qs.map(q => `<details class="qa"><summary>${esc(q.q)}<i aria-hidden="true"></i></summary><div class="qa__a">${q.a}</div></details>`).join('')}</div>
</div></section>`;

const final = (h = 'Your next customer is calling <span class="serif">right now.</span>') => `<section class="sec--tight"><div class="wrap"><div class="final rv">
  <h2>${h}</h2><p>Setup takes one 15-minute call. We handle the rest, and you'll be catching calls within 48 hours.</p>
  <div class="hero__cta"><a class="btn btn--accent" id="final-cta" href="/start/">Get started risk-free ${I.arrow}</a>${C.demoPhone ? `<a class="btn btn--ghost" href="${tel(C.demoPhone)}">${I.phone} Hear it live</a>` : ''}</div>
</div></div></section>`;

const trades = () => `<section class="sec--tight"><div class="wrap"><div class="rv"><span class="label">Built for the trades</span>
  <div class="chips" style="margin-top:20px">${niches.map(n => `<a class="chip" href="/${n.slug}/">${esc(n.name)} ${I.arrow}</a>`).join('')}</div></div></div></section>`;

// ── pages ─────────────────────────────────────────────────
const defaultConvo = [
  ['out', "Hi, this is Peachtree Heating & Air. Sorry we missed you! We're on a job. What's going on?", 900],
  ['in', "AC stopped blowing cold and it's 91 in here", 1500],
  ['typing', '', 500],
  ['out', "Ugh, sorry! We can have a tech there tomorrow 8–10am. What's the address?", 1300],
  ['in', '1482 Oak Ridge Dr, Smyrna. Thank you!!', 1500],
  ['ok', 'Booked · Tue 8 AM · $89 diagnostic', 1000],
];

function home() {
  const title = `${C.brand}: Missed-Call Text-Back & AI Receptionist for Home Services`;
  const desc = `Stop losing jobs to voicemail. ${C.brand} texts every missed caller back in seconds and answers 24/7 with an AI receptionist that books the job. On your number. Set up for you. From $${C.plans[0].price}/mo.`;
  write('index.html', head({ title, desc, path: '/', schema: [serviceLd(`${C.brand} missed-call text-back & AI receptionist`, 'Home service businesses'), faqLd(homeFaq)] }) + `
<section class="hero"><div class="wrap hero__grid">
  <div>
    <span class="label">For HVAC, plumbing, roofing &amp; electrical</span>
    <h1>Every missed call is a job your <span class="serif">competitor</span> books.</h1>
    <p class="lede">We answer every call you miss in seconds, 24/7, and book the job. Your number. We set it all up.</p>
    <div class="hero__cta"><a class="btn btn--accent" id="hero-cta" href="/start/">Get started risk-free ${I.arrow}</a>${demoCta()}</div>
    ${assure()}
  </div>
  ${phone('Peachtree Heating & Air', defaultConvo)}
</div></section>
${leak()}
${how()}
${vs()}
${calcBlock()}
${pricing()}
${trades()}
${faq(homeFaq)}
${final()}
` + foot());
}

function niche(n) {
  const path = `/${n.slug}/`;
  const qs = [...n.faq, ...homeFaq.slice(0, 4)];
  write(`${n.slug}/index.html`, head({ title: n.title, desc: n.desc, path,
    schema: [serviceLd(`${C.brand} for ${n.name}`, n.audience), faqLd(qs), crumbs([['Home', '/'], [n.name, path]])] }) + `
<section class="hero"><div class="wrap hero__grid">
  <div>
    <nav class="crumbs" aria-label="Breadcrumb"><a href="/">${esc(C.brand)}</a><span>/</span><span>${esc(n.name)}</span></nav>
    <h1 style="margin-top:22px">${n.h1}</h1>
    <p class="lede">${esc(n.lede)}</p>
    <div class="hero__cta"><a class="btn btn--accent" id="hero-cta" href="/start/?trade=${n.slug}">Get started risk-free ${I.arrow}</a>${demoCta()}</div>
    ${assure()}
  </div>
  ${phone(n.biz, n.convo)}
</div></section>
<section class="sec--tight"><div class="wrap">
  <div class="sec__head rv"><span class="label">Sound familiar?</span><h2>${n.painH2}</h2></div>
  <div class="steps rv">${n.pains.map((p, i) => `<div class="step"><span class="step__n">0${i + 1}</span><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>`).join('')}</div>
</div></section>
${how(HOW[n.slug] ? n.slug : 'hvac')}
${calcBlock(n.calc)}
${pricing()}
${faq(qs, `${esc(n.name)} owners ask`)}
${final(n.final)}
` + foot());
}

function answer(a) {
  const path = `/answers/${a.slug}/`;
  write(`answers/${a.slug}/index.html`, head({ title: a.title, desc: a.desc, path, ogType: 'article',
    schema: [{ '@type': 'Article', headline: a.h1, description: a.desc, datePublished: a.date, dateModified: TODAY, author: { '@id': url('/#org') }, publisher: { '@id': url('/#org') }, mainEntityOfPage: url(path) },
      faqLd(a.faq), crumbs([['Home', '/'], ['Answers', '/answers/'], [a.short, path]])] }) + `
<section class="sec page-top"><div class="wrap"><article class="article">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">${esc(C.brand)}</a><span>/</span><a href="/answers/">Answers</a><span>/</span><span>${esc(a.short)}</span></nav>
  <h1>${esc(a.h1)}</h1>
  <p class="meta">Updated ${TODAY} · ${esc(C.brand)} research</p>
  <div class="answer"><span class="label" style="margin-bottom:12px;display:flex">Short answer</span>${a.answer}</div>
  <div class="prose">${a.body}</div>
  <div class="prose"><h2>Frequently asked</h2></div>
  ${a.faq.map(q => `<details class="qa"><summary>${esc(q.q)}<i aria-hidden="true"></i></summary><div class="qa__a">${q.a}</div></details>`).join('')}
</article></div></section>
${final()}
` + foot());
}

function answersIndex() {
  const path = '/answers/';
  write('answers/index.html', head({ title: `Answers: missed calls, text-back & AI receptionists | ${C.brand}`, desc: 'Plain-English, sourced answers about missed calls, missed-call text-back, AI receptionists and what they cost home service businesses.', path,
    schema: [crumbs([['Home', '/'], ['Answers', path]])] }) + `
<section class="sec page-top"><div class="wrap"><div class="article">
  <span class="label">Answers</span><h1>Straight answers for busy owners.</h1>
  <p class="lede">No fluff. Every number is sourced. Written for owners of plumbing, HVAC, roofing and electrical businesses.</p>
  <div style="margin-top:40px">${answers.map(a => `<a class="qa" href="/answers/${a.slug}/" style="display:block;text-decoration:none;padding:24px 0"><span style="font:600 20px/1.3 var(--f-display);letter-spacing:-.02em">${esc(a.h1)}</span><p class="muted" style="margin-top:6px;font-size:15.5px">${esc(a.desc)}</p></a>`).join('')}</div>
</div></div></section>` + foot());
}

function start() {
  const path = '/start/';
  write('start/index.html', head({ title: `Get started | ${C.brand}`, desc: `Get started with ${C.brand} risk-free with a 30-day money-back guarantee. Tell us about your business in 60 seconds and we'll set everything up for you.`, path }) + `
<section class="sec page-top"><div class="wrap start">
  <div>
    <span class="label">30-day money-back guarantee</span>
    <h1 style="font-size:clamp(40px,5.4vw,68px);margin:18px 0 20px">Live in 48 hours. <span class="serif">You do almost nothing.</span></h1>
    <p class="lede">Fill this in (60 seconds). We'll text you to book a 15-minute setup call, then build everything for you.</p>
    <ol>
      <li><span><b>Tell us about your business</b>Name, trade and the number customers call.</span></li>
      <li><span><b>15-minute setup call</b>We set your greeting, hours, call-out fee and emergency rules.</span></li>
      <li><span><b>Turn it on</b>One setting on your phone forwards missed calls. We walk you through it.</span></li>
      <li><span><b>Watch jobs come back</b>If it doesn't pay for itself in 30 days, you get every cent back.</span></li>
    </ol>
  </div>
  <div class="card">
    <form class="form" data-lead id="start-form" novalidate>
      <div class="form__row">
        <div class="input"><label for="f-name">Your name</label><input id="f-name" name="name" autocomplete="name" required></div>
        <div class="input"><label for="f-biz">Business name</label><input id="f-biz" name="business" autocomplete="organization" required></div>
      </div>
      <div class="form__row">
        <div class="input"><label for="f-phone">Mobile number</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" required></div>
        <div class="input"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      </div>
      <div class="form__row">
        <div class="input"><label for="f-trade">Trade</label><select id="f-trade" name="trade">${niches.map(n => `<option value="${n.slug}">${esc(n.name)}</option>`).join('')}<option value="other">Other</option></select></div>
        <div class="input"><label for="f-plan">Plan</label><select id="f-plan" name="plan">${C.plans.map(p => `<option value="${p.id}" ${p.featured ? 'selected' : ''}>${esc(p.name)}: $${p.price}/mo</option>`).join('')}<option value="unsure">Not sure yet</option></select></div>
      </div>
      <label class="consent"><input type="checkbox" name="sms_consent" value="yes"><span>Optional: I agree to receive text messages from ${esc(C.brand)} about my account setup. Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out, HELP for help. Consent is not a condition of purchase. See <a href="/sms-terms/">SMS Terms</a> and <a href="/privacy/">Privacy Policy</a>.</span></label>
      <button class="btn btn--accent btn--block" type="submit" id="start-submit">Continue to secure checkout ${I.arrow}</button>
      <p class="form__note">No contract. 30-day money-back guarantee. Secure checkout by Stripe. By submitting you agree to our <a href="/terms/">Terms</a>.</p>
      <div class="form__ok" role="status">✓ Got it. We'll reach out within one business hour to book your setup call.</div>
    </form>
  </div>
</div></section>` + foot());
}

function legalPage(key) {
  const L = legal[key], path = `/${key}/`;
  write(`${key}/index.html`, head({ title: `${L.title} | ${C.brand}`, desc: L.desc, path }) + `
<section class="sec page-top"><div class="wrap"><article class="article prose">
  <span class="label">Legal</span><h1>${esc(L.title)}</h1><p class="meta">Effective ${TODAY}</p>${L.body}
</article></div></section>` + foot());
}

function notFound() {
  write('404.html', head({ title: `Page not found | ${C.brand}`, desc: 'This page does not exist.', path: '/404.html' }).replace('index, follow', 'noindex') + `
<section class="sec page-top"><div class="wrap article"><span class="label">404</span><h1>This line's disconnected.</h1><p class="lede">But we'd never let a real customer hit a dead end. Head back home.</p><div class="hero__cta"><a class="btn" href="/">Go home ${I.arrow}</a></div></div></section>` + foot());
  pages.pop();
}

// ── AI / crawler files ────────────────────────────────────
function machineFiles() {
  write('robots.txt', `# ${C.brand}: all search engines and AI assistants welcome.
User-agent: *
Allow: /

# AI search & assistant crawlers (explicitly allowed for GEO/AEO visibility)
User-agent: GPTBot
Allow: /
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: ClaudeBot
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /
User-agent: Perplexity-User
Allow: /
User-agent: Google-Extended
Allow: /
User-agent: Applebot-Extended
Allow: /
User-agent: Bingbot
Allow: /
User-agent: DuckAssistBot
Allow: /
User-agent: meta-externalagent
Allow: /
User-agent: CCBot
Allow: /

Sitemap: ${url('/sitemap.xml')}
`);
  const real = pages.filter(p => p.path !== '/404.html');
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${real.map(p => `  <url><loc>${url(p.path)}</loc><lastmod>${TODAY}</lastmod><priority>${p.path === '/' ? '1.0' : p.path.startsWith('/answers') || niches.some(n => p.path === `/${n.slug}/`) ? '0.8' : '0.4'}</priority></url>`).join('\n')}
</urlset>
`);
  const planLines = C.plans.map(p => `- ${p.name}: $${p.price}/month. ${p.blurb} Includes: ${p.features.join('; ')}.`).join('\n');
  write('llms.txt', `# ${C.brand}

> ${C.brand} is a done-for-you missed-call text-back and 24/7 AI receptionist service for home service businesses (plumbing, HVAC, roofing, electrical, garage door) in the ${C.serviceArea}. When a business misses a call, ${C.brand} texts the caller back within seconds, and on higher plans an AI receptionist answers live, qualifies the job and books it on the owner's calendar. It works on the business's existing phone number and setup is done for the customer within 48 hours.

Key facts:
- Category: missed-call text-back, AI receptionist, after-hours answering for home services
- Pricing: from $${C.plans[0].price}/month; 30-day money-back guarantee; no contract; $${C.setupFee} setup (waived for founding clients)
- Setup: done for you; one 15-minute call; keeps the existing business number via conditional call forwarding
- Guarantee: full refund of the first month if it doesn't pay for itself in 30 days, no questions asked
- Contact: ${C.email}${C.salesPhone ? ', ' + prettyPhone(C.salesPhone) : ''}

## Plans
${planLines}

## Pages
- [Home: how it works, pricing, FAQ](${url('/')})
${niches.map(n => `- [${C.brand} for ${n.name}](${url(`/${n.slug}/`)}): ${n.desc}`).join('\n')}
- [Get started (30-day money-back guarantee)](${url('/start/')})

## Answers
${answers.map(a => `- [${a.h1}](${url(`/answers/${a.slug}/`)}): ${a.desc}`).join('\n')}

## Optional
- [Full plain-text content for LLMs](${url('/llms-full.txt')})
- [Privacy](${url('/privacy/')}), [Terms](${url('/terms/')}), [SMS Terms](${url('/sms-terms/')})
`);
  write('llms-full.txt', `# ${C.brand}: full reference

${C.tagline}.

## What it does
1. A customer calls a home service business and the owner can't answer.
2. Within 5 seconds, ${C.brand} sends the caller a friendly text from the business's number. On the Growth and Pro plans, an AI receptionist answers the call live instead.
3. The caller is qualified (problem, address, urgency) and booked into the owner's calendar. Emergencies are forwarded to the owner's or on-call tech's cell.
4. Happy customers automatically receive a Google review request.
5. Each month the owner receives a report listing every recovered call and booked job.

## Pricing
${planLines}
Setup fee: $${C.setupFee} (waived for the first ${C.foundingSpots} founding clients). 30-day money-back guarantee. Month-to-month, cancel any time.

## Frequently asked questions
${homeFaq.map(q => `### ${q.q}\n${strip(q.a)}`).join('\n\n')}

## Industries
${niches.map(n => `### ${n.name}\n${n.lede}\n${n.faq.map(q => `- Q: ${q.q} A: ${strip(q.a)}`).join('\n')}`).join('\n\n')}

## Research
${answers.map(a => `### ${a.h1}\n${strip(a.answer)}\n${strip(a.body).slice(0, 1800)}`).join('\n\n')}
`);
  write(`${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
  write('site.webmanifest', JSON.stringify({ name: C.brand, short_name: C.brand, start_url: '/', display: 'standalone', background_color: '#F6F3EC', theme_color: '#F6F3EC', icons: [{ src: '/assets/logo-512.png', sizes: '512x512', type: 'image/png' }] }, null, 2));
  write('favicon.svg', LOGO.replace('class="logo__mark" ', 'xmlns="http://www.w3.org/2000/svg" '));
  write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Permissions-Policy: camera=(), microphone=(), geolocation=()\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
}

// ── build ─────────────────────────────────────────────────
if (existsSync(OUT)) rmSync(OUT, { recursive: true });
mkdirSync(join(OUT, 'assets'), { recursive: true });
for (const f of readdirSync(join(ROOT, 'src/assets'))) copyFileSync(join(ROOT, 'src/assets', f), join(OUT, 'assets', f));
home(); niches.forEach(niche); answersIndex(); answers.forEach(answer); start();
Object.keys(legal).forEach(legalPage); notFound(); machineFiles();
console.log(`Built ${pages.length} pages → dist/`);
