// Homepage FAQ. Written to remove every reason not to start. Also feeds FAQPage schema + llms-full.txt.
import { config as C } from '../config.mjs';

export const homeFaq = [
  { q: 'Do I need a new phone number?',
    a: `<p>No. You keep the number on your trucks, website and Google profile. We turn on conditional call forwarding, a free setting every carrier supports, so only calls you don't answer come to ${C.brand}. It takes about two minutes and we walk you through it.</p>` },
  { q: 'How much work is setup for me?',
    a: `<p>One 15-minute call. We ask about your services, hours, service area, call-out fee and how you handle emergencies, then build and test everything for you. AI answering can go live the same day. Text-back goes live once carriers approve business texting, usually within 1–7 days.</p>` },
  { q: 'Will customers know it’s AI? Will it sound robotic?',
    a: '<p>It sounds natural and friendly, and it introduces itself as the assistant for your business. We never pretend it’s a person. Most callers just care that someone answered and booked them. You pick the voice and approve the script before anything goes live.</p>' },
  { q: 'What happens with emergencies?',
    a: '<p>You set the rules. For example: “burst pipe” or “no heat” forwards straight to your cell or on-call tech, while routine jobs get booked. You get a text summary of every conversation either way.</p>' },
  { q: 'Is there a contract?',
    a: `<p>No. It's month-to-month after your ${C.trialDays}-day free trial. Cancel by replying to any email. No forms, no retention calls.</p>` },
  { q: 'What if it doesn’t make me money?',
    a: '<p>Then you shouldn’t pay for it. If it doesn’t recover more revenue than it costs in your first 30 paid days, we refund that month. Your monthly report shows every saved call and booked job, so the math is never a guess.</p>' },
  { q: 'Do I have to learn new software?',
    a: '<p>No. Summaries and replies come to your phone by text. There’s an optional app and inbox if you want to reply from one place, but you never have to open it.</p>' },
  { q: 'Is texting my callers legal?',
    a: '<p>Yes. We only reply to people who just called you, every message identifies your business, and anyone can reply STOP. We register your texting with US carriers (A2P 10DLC) so messages are delivered and compliant.</p>' },
  { q: 'Are there per-call or per-minute fees?',
    a: '<p>Your monthly price is flat. Growth and Pro include 500 AI receptionist minutes a month, which covers most 1–10 truck shops. If you ever go over, extra minutes are $0.20 each and we’ll tell you before it happens.</p>' },
  { q: 'Does it work with my scheduling software?',
    a: '<p>It books into Google Calendar or Outlook out of the box, and can hand jobs to Jobber, Housecall Pro or ServiceTitan via their booking links or integrations. Tell us what you use on the setup call.</p>' },
];
