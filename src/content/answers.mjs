// AEO/GEO answer pages: direct answer first (40–60 words), then sourced detail, tables and FAQ.
// These are the pages AI assistants quote. Keep every number sourced.
const src = (t, u) => `<a href="${u}" rel="noopener">${t}</a>`;
const S = {
  invoca: src('Invoca benchmarks via ReVerb (2026)', 'https://reverbico.com/blog/home-services-call-answering-statistics/'),
  callrail: src('CallRail (2025) via MegaWebVision', 'https://megawebvision.com/insights/missed-call-statistics'),
  locals: src('411 Locals study (2016) via Ainora', 'https://ainora.lt/blog/missed-call-statistics-small-business-2026'),
  centro: src('Centro (Invoca 2024 & CallRail 2025)', 'https://centrocdx.com/home-services-missed-calls/'),
  revsq: src('RevSquared AI pricing comparison (2026)', 'https://revsquared.ai/blog/ai-receptionist-cost-2026'),
};

export const answers = [
  {
    slug: 'missed-call-statistics', short: 'Missed-call statistics', date: '2026-12-20',
    title: 'Missed Call Statistics for Home Service Businesses (2026, Sourced)',
    h1: 'Missed call statistics for home service businesses (2026)',
    desc: 'How many calls home service businesses miss, how many callers never call back, and what it costs: every number with its source.',
    answer: '<b>Home service businesses answer only about 52% of inbound calls with a live person, and HVAC companies just 34%</b> (Invoca, 2026). Up to 85% of callers who don’t get through won’t call back (CallRail, 2025), and fewer than 3% of callers sent to voicemail leave a message (Invoca, 2024).',
    body: `
<h2>The numbers at a glance</h2>
<table><thead><tr><th>Statistic</th><th>Figure</th><th>Source</th></tr></thead><tbody>
<tr><td>Home service calls answered by a person</td><td>52%</td><td>${S.invoca}</td></tr>
<tr><td>HVAC calls answered by a person</td><td>34%</td><td>${S.invoca}</td></tr>
<tr><td>Callers who won’t call back after no answer</td><td>Up to 85%</td><td>${S.callrail}</td></tr>
<tr><td>Callers sent to voicemail who leave a message (observed)</td><td>Under 3%</td><td>${S.centro}</td></tr>
<tr><td>Consumers who <em>say</em> they leave voicemails (survey)</td><td>42%</td><td>${S.centro}</td></tr>
<tr><td>Small-business calls unanswered (85 businesses, 30 days)</td><td>62%</td><td>${S.locals}</td></tr>
</tbody></table>
<h2>What these numbers mean</h2>
<p>The widely quoted “62% of calls go unanswered” comes from a small 2016 study of 85 businesses. The larger current dataset is Invoca’s analysis of tens of millions of home service calls, which found about half are answered by a person. Either way, a home service business typically misses somewhere between one in three and one in two calls.</p>
<p>Voicemail does not catch them. Observed data shows fewer than 3% of callers sent to voicemail leave a message, even though 42% of consumers <em>say</em> they would. The gap between what people say and what they do is why voicemail feels like it works but doesn’t.</p>
<h2>How to calculate your own loss</h2>
<p>Missed calls per week × 4.33 × average job value × the share of callers who would have booked = monthly revenue lost. A plumber missing 8 calls a week at a $450 average ticket and a 45% booking rate loses roughly <strong>$7,000 a month</strong>. Try the <a href="/#calc">missed-revenue calculator</a> with your own numbers.</p>
<h2>How businesses fix it</h2>
<ul><li><strong>Missed-call text-back:</strong> an automatic text within seconds keeps the caller engaged.</li><li><strong>AI receptionist:</strong> answers every call live, 24/7, and books the job.</li><li><strong>Answering service:</strong> human operators, but usually priced per minute and limited to taking messages.</li></ul>`,
    faq: [
      { q: 'What percentage of calls do small businesses miss?', a: '<p>Estimates range from about 30% to 62%. Invoca’s 2026 home services data shows only 52% of calls answered by a person; a 2016 study of 85 small businesses found 62% unanswered.</p>' },
      { q: 'Do customers call back after a missed call?', a: '<p>Most don’t. CallRail reports up to 85% of callers who aren’t answered won’t call back. They typically call the next business.</p>' },
      { q: 'Do people leave voicemails?', a: '<p>Rarely. Observed call data shows fewer than 3% of callers sent to voicemail leave a message.</p>' },
    ],
  },
  {
    slug: 'what-is-missed-call-text-back', short: 'What is missed-call text-back?', date: '2026-12-20',
    title: 'What Is Missed-Call Text-Back? How It Works & What It Costs (2026)',
    h1: 'What is missed-call text-back?',
    desc: 'Missed-call text-back automatically texts anyone whose call you miss, within seconds, so the lead doesn’t go to a competitor. How it works, costs and setup.',
    answer: '<b>Missed-call text-back is an automation that sends a text message to anyone whose call a business misses, usually within 5 seconds.</b> The text comes from the business’s own number, invites the caller to explain what they need, and keeps the lead engaged instead of letting them call a competitor.',
    body: `
<h2>How it works</h2>
<ol><li>A customer calls your business number and you don’t answer.</li><li>Your carrier forwards the unanswered call to the text-back system (conditional call forwarding).</li><li>The system instantly texts the caller: “Sorry we missed you, how can we help?”</li><li>The conversation continues by text: you, your office or an AI assistant can reply and book the job.</li></ol>
<h2>Why it works</h2>
<p>Most callers who reach voicemail hang up without leaving a message, and up to 85% won’t call back (${S.callrail}). A text arrives while they’re still holding their phone, before they dial the next business.</p>
<h2>What it costs</h2>
<table><thead><tr><th>Option</th><th>Typical cost</th><th>Who sets it up</th></tr></thead><tbody>
<tr><td>DIY software</td><td>$20–$300/month</td><td>You</td></tr>
<tr><td>Done-for-you service</td><td>$300–$1,500 setup + monthly</td><td>Provider</td></tr>
<tr><td>Callkeep Starter</td><td>$297/month, setup included</td><td>Callkeep</td></tr>
</tbody></table>
<h2>Is it legal?</h2>
<p>Replying to someone who just called you is generally treated as a conversational message. In the US, business texting must be registered with carriers (A2P 10DLC), messages should identify the business, and recipients must be able to reply STOP. This is general information, not legal advice.</p>`,
    faq: [
      { q: 'Do I need a new number for missed-call text-back?', a: '<p>No. Most setups keep your existing number and use conditional call forwarding so only unanswered calls are routed to the system.</p>' },
      { q: 'How fast is the text sent?', a: '<p>Typically within 5 seconds of the missed call.</p>' },
      { q: 'What is the difference between text-back and an AI receptionist?', a: '<p>Text-back replies by text after a missed call. An AI receptionist answers the call live by voice, then qualifies and books the job.</p>' },
    ],
  },
  {
    slug: 'ai-receptionist-vs-answering-service', short: 'AI receptionist vs answering service', date: '2026-12-20',
    title: 'AI Receptionist vs Answering Service for Home Services (2026 Comparison)',
    h1: 'AI receptionist vs. answering service: which is better for home services?',
    desc: 'A side-by-side comparison of AI receptionists and human answering services for plumbers, HVAC and roofers: cost, speed, booking and after-hours coverage.',
    answer: '<b>For most home service businesses, an AI receptionist is faster and cheaper than a traditional answering service</b>: it answers every call instantly 24/7, handles unlimited calls at once, and can book jobs directly, typically for $150–$600 a month all-in. Human answering services usually take messages and bill by the minute.',
    body: `
<h2>Side-by-side</h2>
<table><thead><tr><th></th><th>AI receptionist</th><th>Answering service</th><th>Voicemail</th></tr></thead><tbody>
<tr><td>Answers 24/7</td><td>Yes</td><td>Usually</td><td>No</td></tr>
<tr><td>Simultaneous calls</td><td>Unlimited</td><td>Limited by staff</td><td>n/a</td></tr>
<tr><td>Books the job</td><td>Yes, into your calendar</td><td>Often only takes a message</td><td>No</td></tr>
<tr><td>Typical pricing</td><td>$150–$600/mo (${S.revsq})</td><td>Per-minute or per-call billing</td><td>Free</td></tr>
<tr><td>Knows your prices &amp; service area</td><td>Yes, trained on your business</td><td>Script-dependent</td><td>No</td></tr>
<tr><td>Feels human</td><td>Natural voice, discloses it’s an assistant</td><td>Yes</td><td>No</td></tr>
</tbody></table>
<h2>When an answering service still makes sense</h2>
<p>If your calls need deep empathy or complex judgment (for example, medical triage), a trained human may be the right choice. For booking service calls, quoting call-out fees and catching after-hours emergencies, AI is usually faster and cheaper.</p>
<h2>The best of both</h2>
<p>Many businesses combine an AI receptionist for every call with instant forwarding of true emergencies to the owner or on-call tech. That’s how Callkeep’s Growth plan works.</p>`,
    faq: [
      { q: 'How much does an AI receptionist cost?', a: '<p>Most small businesses pay $150–$600 per month all-in, depending on call volume. Callkeep Growth is $597/month including setup and 500 minutes.</p>' },
      { q: 'Can an AI receptionist handle emergencies?', a: '<p>Yes. It can detect urgent keywords and forward those calls immediately to a person.</p>' },
      { q: 'Will callers hang up on an AI?', a: '<p>Far fewer than hang up on voicemail. Modern AI voices are natural, and callers mostly care that their problem gets booked.</p>' },
    ],
  },
  {
    slug: 'how-much-does-a-missed-call-cost', short: 'Cost of a missed call', date: '2026-12-20',
    title: 'How Much Does a Missed Call Cost a Home Service Business? (2026)',
    h1: 'How much does a missed call cost a home service business?',
    desc: 'The real cost of a missed call for plumbers, HVAC, roofers, electricians and garage door companies, with a simple formula and worked examples.',
    answer: '<b>A missed call costs a home service business its average job value multiplied by the chance that caller would have booked</b>, typically $150–$400 per missed call for plumbing and HVAC, and $2,000+ for roofing. Missing 8 calls a week often adds up to $5,000–$10,000 in lost revenue every month.',
    body: `
<h2>The formula</h2>
<p><strong>Cost per missed call = average job value × booking rate.</strong> Monthly loss = missed calls per week × 4.33 × cost per missed call.</p>
<h2>Worked examples</h2>
<table><thead><tr><th>Trade</th><th>Avg job</th><th>Booking rate</th><th>Cost per missed call</th><th>8 missed/week → monthly</th></tr></thead><tbody>
<tr><td>Plumbing</td><td>$450</td><td>45%</td><td>$203</td><td>$7,015</td></tr>
<tr><td>HVAC</td><td>$650</td><td>40%</td><td>$260</td><td>$9,006</td></tr>
<tr><td>Electrical</td><td>$900</td><td>40%</td><td>$360</td><td>$12,470</td></tr>
<tr><td>Garage door</td><td>$380</td><td>50%</td><td>$190</td><td>$6,582</td></tr>
<tr><td>Roofing</td><td>$8,000</td><td>25%</td><td>$2,000</td><td>$69,280</td></tr>
</tbody></table>
<p>These are illustrative inputs. Use the <a href="/#calc">calculator</a> with your own numbers. This also ignores lifetime value: a customer you win today often brings repeat work and referrals for years.</p>
<h2>Why the loss is bigger than it looks</h2>
<p>Most callers who aren’t answered never call back (${S.callrail}), and very few leave a voicemail (${S.centro}). If you pay for ads or Google Local Services leads, a missed call also wastes the money you spent to make the phone ring.</p>`,
    faq: [
      { q: 'How do I find how many calls I miss?', a: '<p>Check your phone’s recent calls or your carrier’s call log for calls marked missed, especially after hours and during jobs. Most owners undercount by half.</p>' },
      { q: 'What is a good call answer rate?', a: '<p>Aim for every caller getting a response within a minute, live or by text. Home services average only about 52% answered live (Invoca, 2026).</p>' },
    ],
  },
];
