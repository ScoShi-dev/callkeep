// Legal pages written to satisfy US carrier A2P 10DLC review (privacy no-sharing clause, SMS program terms).
// Not legal advice. Have a lawyer review before scaling.
import { config as C } from '../config.mjs';
const B = C.brand;

export const legal = {
  privacy: {
    title: 'Privacy Policy',
    desc: `How ${B} collects, uses and protects your information.`,
    body: `
<p>${B} (“we”, “us”) provides missed-call text-back and AI receptionist services to businesses. This policy explains what we collect and how we use it.</p>
<h2>Information we collect</h2>
<ul><li><strong>From our clients:</strong> name, business name, email, phone number, billing details and service settings.</li><li><strong>From callers to our clients:</strong> phone number, messages, call recordings and transcripts, and details provided to book a service, processed on behalf of our client.</li><li><strong>From website visitors:</strong> information submitted in forms and basic analytics data.</li></ul>
<h2>How we use it</h2>
<p>To provide and improve the service, respond to inquiries, send account and service messages, process payments and meet legal obligations.</p>
<h2>SMS and mobile information</h2>
<p><strong>No mobile information will be shared with third parties or affiliates for marketing or promotional purposes.</strong> All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. Information may be shared with subcontractors that support delivery of the service (for example, telecom and hosting providers) solely to provide the service.</p>
<h2>Sharing</h2>
<p>We do not sell personal information. We share data only with service providers acting on our behalf, when required by law, or with your consent.</p>
<h2>Retention and security</h2>
<p>We keep data only as long as needed to provide the service or meet legal requirements, and protect it with industry-standard safeguards.</p>
<h2>Your choices</h2>
<p>You may request access, correction or deletion of your information by emailing <a href="mailto:${C.email}">${C.email}</a>. Reply STOP to any text to opt out of messages.</p>
<h2>Contact</h2>
<p>${B} · <a href="mailto:${C.email}">${C.email}</a></p>`,
  },
  terms: {
    title: 'Terms of Service',
    desc: `The terms that govern use of ${B}.`,
    body: `
<p>By using ${B} you agree to these terms.</p>
<h2>The service</h2>
<p>${B} provides missed-call text-back, AI receptionist, review request and related services to businesses. Features vary by plan.</p>
<h2>Trial, billing and cancellation</h2>
<p>New clients receive a ${C.trialDays}-day free trial. After the trial, plans renew monthly until cancelled. You can cancel any time by emailing <a href="mailto:${C.email}">${C.email}</a>; cancellation takes effect at the end of the current billing period. Usage beyond included AI minutes is billed at the rate shown on our website.</p>
<h2>Guarantee</h2>
<p>If, in your first 30 paid days, the service does not recover revenue greater than your monthly fee as shown by your recovered-calls report and your confirmation of booked jobs, we will refund that month’s fee upon request within 15 days of the period ending.</p>
<h2>Your responsibilities</h2>
<p>You agree to use the service lawfully, including complying with applicable telemarketing, privacy and messaging laws, to provide accurate business information, and not to use the service to send unsolicited marketing messages.</p>
<h2>AI disclosure</h2>
<p>Our AI receptionist identifies itself as an assistant for your business. You are responsible for any additional disclosures required in your jurisdiction, including call-recording notices.</p>
<h2>Limitation of liability</h2>
<p>The service is provided “as is”. To the fullest extent permitted by law, our total liability is limited to the fees you paid in the three months before the claim. We are not liable for lost profits or for carrier delivery failures outside our control.</p>
<h2>Changes</h2>
<p>We may update these terms and will notify clients of material changes by email.</p>
<h2>Contact</h2>
<p><a href="mailto:${C.email}">${C.email}</a></p>`,
  },
  'sms-terms': {
    title: 'SMS Terms',
    desc: `Terms for text messages sent by ${B} and on behalf of ${B} clients.`,
    body: `
<h2>Program description</h2>
<p><strong>${B} account messages:</strong> when you opt in on our website, ${B} sends texts about your trial, setup appointments and account.</p>
<p><strong>Missed-call replies for our clients:</strong> when you call a business that uses ${B} and the call is not answered, you may receive a text from that business in reply to your call, to help schedule the service you called about.</p>
<h2>Message frequency</h2>
<p>Message frequency varies based on your conversation. Message and data rates may apply.</p>
<h2>Opt out and help</h2>
<p>Reply <strong>STOP</strong> at any time to stop receiving messages. You will receive one confirmation message. Reply <strong>HELP</strong> for help, or email <a href="mailto:${C.email}">${C.email}</a>.</p>
<h2>Carriers</h2>
<p>Carriers are not liable for delayed or undelivered messages.</p>
<h2>Privacy</h2>
<p>See our <a href="/privacy/">Privacy Policy</a>. Mobile opt-in data and consent are never shared with third parties for marketing purposes.</p>
<h2>Sample messages</h2>
<ul><li>“Hi, this is Northside Plumbing. Sorry we missed your call! How can we help? Reply STOP to opt out.”</li><li>“${B}: Your setup call is confirmed for Tue 10:00 AM. Reply HELP for help, STOP to opt out.”</li></ul>`,
  },
};
