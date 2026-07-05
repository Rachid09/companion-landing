# COMPANION — Landing Page

Analog-horror landing page for the browser game **COMPANION**. Single page, one job: collect email addresses for the launch broadcast.

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Email storage + bulk send:** Resend (Audiences + Broadcasts)
- **Hosting:** Vercel free plan
- **Assets:** zero — pure CSS scanlines, grain, and chromatic aberration for sub-2s mobile load

---

## 1. Local setup

```bash
cd companion-landing
npm install
cp .env.local.example .env.local
# fill in RESEND_API_KEY and RESEND_AUDIENCE_ID (steps below)
npm run dev
```

Open http://localhost:3000.

---

## 2. Get your Resend credentials

You only need to do this once.

1. **Sign up** at https://resend.com (free tier: 3,000 emails/month, 100/day, unlimited contacts).
2. **Create an API key:** dashboard → **API Keys** → **Create** → give it write access. Copy the `re_...` value into `RESEND_API_KEY`.
3. **Create an audience:** dashboard → **Audiences** → **Create Audience** → name it e.g. `COMPANION Broadcast`. Open the audience — its UUID is the last segment of the URL (`https://resend.com/audiences/<UUID>`). Copy that into `RESEND_AUDIENCE_ID`.

That's it. Every successful form submission calls `resend.contacts.create({ audienceId, email })` and the address shows up under **Audiences → COMPANION Broadcast** instantly.

### Where do I see the submitted emails?

**resend.com → Audiences → your audience.** Each row is a subscriber. You can export CSV, delete individually, or …

### How do I send a bulk email later?

**resend.com → Broadcasts → New Broadcast**, pick the audience, write the email, hit send. No code changes required. Free tier covers 3,000 sends/month.

> **Note on sending domain:** collecting contacts works immediately with no domain setup. To actually *send* a Broadcast, Resend requires you to verify a sending domain (Dashboard → **Domains** → add DNS records). Do this once before your first campaign.

---

## 3. Deploy to Vercel (free plan)

### Option A — one-click via GitHub (recommended)

1. Push this folder to a new GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. **Environment Variables** — add both, then deploy:
   - `RESEND_API_KEY` = your `re_...` key
   - `RESEND_AUDIENCE_ID` = your audience UUID
5. Click **Deploy**. First build takes ~60s.

### Option B — Vercel CLI

```bash
npm i -g vercel
vercel login
vercel                     # link + first deploy (preview)
vercel env add RESEND_API_KEY production
vercel env add RESEND_AUDIENCE_ID production
vercel --prod              # promote to production
```

### Post-deploy sanity check

1. Open your `*.vercel.app` URL on a phone.
2. Submit a test email.
3. Confirm you see **"THE BROADCAST WILL FIND YOU."**
4. Refresh https://resend.com/audiences/<your-id> — the address is there.

---

## 4. Environment variables

| Name                  | Purpose                                        | Where |
|-----------------------|------------------------------------------------|-------|
| `RESEND_API_KEY`      | Auth token for the Resend Contacts API         | Resend → API Keys |
| `RESEND_AUDIENCE_ID`  | Which audience to add submitted emails to      | Resend → Audiences → URL |

Both must be set in Vercel (Preview + Production) and locally in `.env.local`.

---

## 5. Visitor experience on mobile

They tap the TikTok link and land on a full-black screen with animated CRT scanlines, a live grain overlay, and a faint whole-page flicker. A pulsing red REC dot in the top bar reads `REC // CH.04 · DOCTOR NOWHERE BROADCAST NETWORK · <live UTC clock>`. The word **COMPANION** dominates the middle of the screen with a jittering red/cyan chromatic-aberration shudder — it looks like a corrupted VHS still. Below it, small monospace text reads *"A first-person recording of the cognito-hazardous entity designated PHEN-228."* followed by the blood-red instruction **"DO NOT LOOK BEHIND YOU."** A single email field labeled `> Submit frequency for next transmission:` sits under a stark white terminal border with a `TRANSMIT ▶` button. The bottom of the screen carries a `//SIGNAL WEAK//` footer and a fine-print content warning about "persistent auditory presence and non-consensual companionship." Submitting reveals a green phosphor line — **THE BROADCAST WILL FIND YOU.** — while the field empties. Errors trigger a red, shuddering **THE SIGNAL WAS LOST. TRY AGAIN.** and preserve what they typed. There are zero external font requests, zero images, and the whole page is a single ~5KB HTML doc plus one small JS chunk, so it paints in well under 2 seconds on 4G.

---

## 6. File map

```
companion-landing/
├── app/
│   ├── layout.tsx              metadata, viewport, root shell
│   ├── page.tsx                the single client page + form
│   ├── globals.css             all the analog-horror styling
│   └── api/subscribe/route.ts  POST → Resend contacts.create
├── .env.local.example          both required env vars
├── next.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```
