# Callkeep Setup Kit — paste, click, done

Everything below is written so you only **copy → paste → click**. Total: ~2 hours once. Each new client after: ~45 min.

> [!TIP]
> Anything in `{{custom_values.x}}` is a GHL **Custom Value**. You set them once per client in *Settings → Custom Values*, and every prompt/template below fills itself in.

---

## Step 1 — Accounts (20 min)

1. **GoHighLevel**: sign up via the HighLevel Bootcamp page (30-day trial) → choose **Starter $97**. Agency name: `Callkeep`.
2. Agency settings → **Phone System → LC Phone** → enable. **Wallet** → add $10, auto-recharge OFF.
3. **Sub-Accounts → Create** → name `Callkeep Demo` (this is your sales demo line).
4. **Stripe**: create account at stripe.com (sole prop is fine). *(Optional: give me a restricted key via the secure card and I'll create your products + payment links.)*

## Step 2 — Custom Values (per sub-account, 5 min)

*Settings → Custom Values → Add* each:

| Key | Demo value | What it is |
|---|---|---|
| `business_name` | Summit Heating & Air | Client's business |
| `trade` | HVAC | Trade |
| `services` | AC repair, furnace repair, installs, maintenance plans | Services |
| `service_area` | Denver metro, within 25 miles | Area |
| `hours` | Mon–Fri 7am–6pm, emergency 24/7 | Hours |
| `callout_fee` | $89 diagnostic, waived if repaired | Fee |
| `owner_name` | Mike | Owner first name |
| `owner_cell` | +1XXXXXXXXXX | Where lead alerts go |
| `emergency_words` | no heat, no AC, gas smell, flooding, sparking, burning smell | Triggers live transfer |
| `booking_link` | (optional) | Calendar/booking link |

## Step 3 — Phone number (3 min)

*Sub-account → Settings → Phone Numbers → Add Number* → pick the client's local area code. Note it — this is the **forward-to** number.

## Step 4 — Voice AI receptionist (15 min)

*AI Agents → Voice AI → Create Agent* → name `Receptionist` → assign the number above → voice: a natural warm voice → paste this as the **prompt**:

```text
You are the friendly virtual assistant for {{custom_values.business_name}}, a local {{custom_values.trade}} company. You answer calls the team couldn't pick up. Open with: "Thanks for calling {{custom_values.business_name}}, this is the virtual assistant, the team's on a job. How can I help?" Sound warm and efficient. Keep every reply under 2 short sentences.

GOAL: Capture the job so the team can call back and book it.

Collect, one question at a time:
1. Caller's first name.
2. What's going on (the problem, in their words).
3. Service address (street and city).
4. Best callback number (confirm the number they're calling from).
5. When they'd like someone out (today / tomorrow / this week).

FACTS YOU MAY SHARE:
- Services: {{custom_values.services}}
- Service area: {{custom_values.service_area}}
- Hours: {{custom_values.hours}}
- Pricing: {{custom_values.callout_fee}}. For any other price, say "the tech will give you an exact quote on site, no surprises."

EMERGENCIES: If the caller mentions any of: {{custom_values.emergency_words}}, say "That sounds urgent, let me get you to someone right now" and transfer the call to {{custom_values.owner_cell}}. If the transfer fails, take their details and say the owner will call back within 10 minutes.

If the address is outside the service area, politely say so and still take their details in case the team can help.

Never promise an exact arrival time. Never diagnose. Never discuss competitors.

CLOSE: Repeat back name, problem, address and timing in one sentence, then say "Perfect, {{custom_values.owner_name}}'s team will call you back shortly. Thanks for calling {{custom_values.business_name}}!"
```

- **Actions**: add *Call Transfer* → `{{custom_values.owner_cell}}`; add *Update contact fields* (first name, address, notes); enable **post-call summary**.
- **Test**: call the number yourself. Fix tone in the prompt, not the settings.

## Step 5 — Conversation AI for text replies (10 min)

*AI Agents → Conversation AI → Create bot* → mode **Auto-pilot** → channel **SMS** → paste:

```text
You are texting on behalf of {{custom_values.business_name}} ({{custom_values.trade}}). Someone called and we missed them. Your job: get their name, the problem, the service address, and when they want someone out, then tell them {{custom_values.owner_name}}'s team will call back shortly.

Style: casual, human, short (1-2 sentences, no emojis except an occasional 👍). Ask one thing at a time.
Facts: Services: {{custom_values.services}}. Area: {{custom_values.service_area}}. Hours: {{custom_values.hours}}. Pricing: {{custom_values.callout_fee}}; other prices are quoted on site.
If they mention {{custom_values.emergency_words}}, reply "That's urgent, calling the team now, someone will ring you in a few minutes" and stop.
If they ask to stop or aren't interested, reply "No problem, take care!" and stop.
Never invent prices, times, or availability.
```

## Step 6 — SMS templates (5 min)

*Marketing → Snippets → Add* (or paste directly in workflows):

**Missed-call text-back** (sent ~10s after a missed call)
```text
Hi, this is {{custom_values.business_name}}. Sorry we missed your call, we're on a job. What can we help with? Reply here and we'll get you sorted fast. Reply STOP to opt out.
```

**Lead alert to owner**
```text
📞 New lead: {{contact.first_name}} {{contact.phone}}
{{contact.address1}}
Issue: {{contact.notes}}
Tap to call back now.
```

**Review request** (Pro plan, 2 hrs after job marked won)
```text
Thanks for choosing {{custom_values.business_name}}, {{contact.first_name}}! If we did a good job, a quick review helps a ton: {{custom_values.review_link}}
```

**Monthly report to owner**
```text
{{custom_values.business_name}} – this month Callkeep caught {{missed}} missed calls and captured {{leads}} new leads. Nice work. Reply with any changes you want.
```

## Step 7 — Workflows (25 min)

*Automation → Workflows → Create → Start from scratch*

**WF1: Missed call → text-back**
- Trigger: *Call Status* = `Missed` / `No Answer` (inbound)
- Wait 10 seconds
- Send SMS: *Missed-call text-back*
- Conversation AI handles replies automatically
- Publish

**WF2: Lead captured → alert owner**
- Trigger: *Voice AI call ended* OR *Conversation AI – contact details captured* (or *Contact tag added* = `lead-captured`)
- Send SMS to `{{custom_values.owner_cell}}`: *Lead alert to owner* (use "Send Internal Notification → SMS")
- Add tag `lead`
- Publish

**WF3 (Pro): Review request**
- Trigger: *Opportunity status* = Won
- Wait 2 hours → Send SMS *Review request*
- Publish

## Step 8 — A2P 10DLC registration (10 min, approval 1–7 days)

*Settings → Phone Numbers → Trust Center → A2P Wizard.* Paste:

| Field | Answer |
|---|---|
| Brand type | Sole proprietor (no EIN) — or Standard if LLC/EIN |
| Use case | Customer Care |
| Campaign description | `{{business_name}} uses text messaging to respond to customers who called the business and were unable to reach staff. Messages follow up on their service inquiry, collect job details, and confirm callback timing.` |
| Sample message 1 | `Hi, this is Summit Heating & Air. Sorry we missed your call, we're on a job. What can we help with? Reply STOP to opt out.` |
| Sample message 2 | `Thanks Jane, got it: no AC at 123 Main St. Mike's team will call you back shortly. Reply STOP to opt out.` |
| How do users opt in? | `Customers opt in by calling the business phone number and initiating contact. The first message is sent only in direct response to the customer's inbound call, identifies the business, and includes opt-out instructions. Customers can also opt in via the web form at [site]/start/ which includes an SMS consent checkbox. Terms: [site]/sms-terms/` |
| Opt-out keywords | STOP, UNSUBSCRIBE, CANCEL, END, QUIT |
| Help message | `{{business_name}}: for help call [number] or email hello@callkeep.co. Reply STOP to opt out.` |
| Embedded links / phone | Yes / Yes |

> [!WARNING]
> Each **client** needs their own brand registration using *their* legal name and EIN (collected in the intake form). Don't send texts from a number until its campaign is approved — the Voice AI works immediately though.

## Step 9 — Client intake form (send after payment)

*Sites → Forms → New* with these fields (or I can wire this into the site's /start/ page):

1. Business legal name / DBA
2. EIN (for text-message registration) — or "I'm a sole prop"
3. Business address
4. Owner name, cell, email
5. Services you offer (checkboxes + other)
6. Service area (cities / radius)
7. Hours + do you take emergencies?
8. Call-out / diagnostic fee
9. Words that mean "urgent" for you
10. Phone carrier for your business line (Verizon / AT&T / T-Mobile / Other / VoIP)
11. Google review link (optional)

## Step 10 — Forwarding codes to send the client

| Carrier | Forward when unanswered | Turn off |
|---|---|---|
| Verizon | `*71` + number | `*73` |
| AT&T / Cricket | `*004*` + number + `#` (or `**61*number#`) | `##004#` |
| T-Mobile / Metro | `**61*1` + number + `#` | `##61#` |
| VoIP (RingCentral, Google Voice, etc.) | Settings → "No answer forwarding" → number | — |

Text template:
```text
You're live! On your business phone, dial {{code}}{{callkeep_number}} and press call. That's it. Call your own number from another phone and let it ring out to test. 👍
```

## Step 11 — Selling script (cold call / walk-in, 30 sec)

```text
Hey, is this the owner? Quick one, I'm [name], local. I help [trade] companies stop losing jobs from missed calls. When you're under a sink and miss a call, about 8 in 10 people just call the next company. I set up a receptionist that answers or texts back in seconds and texts you the job details. Can I have you call a demo line real quick? It takes 60 seconds. [give demo number]
…
It's $597 a month, no contract, 30-day money-back guarantee. One saved job pays for it. Want me to set you up today?
```

**Objection one-liners**
- *"I answer all my calls."* → "Totally. This only kicks in for the ones you can't. Call your number at 7pm and see what happens."
- *"Too expensive."* → "What's an average job for you? One per month covers it, and you've got 30 days to get your money back."
- *"I tried an answering service."* → "Those take messages. This books the details and texts you in seconds, for less than a part-timer's week."
