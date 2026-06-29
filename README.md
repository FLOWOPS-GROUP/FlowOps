# FlowOps Assistant

Production website and AI sales assistant for **FlowOps Systems** — custom software, business websites, automation, and IT consulting for SMEs and enterprises.

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4 |
| Database | Supabase (PostgreSQL) |
| AI (optional) | Ollama (local LLM) |
| Email | Nodemailer (Gmail SMTP) |
| Automation (optional) | n8n webhook for hot leads |
| Deployment | Vercel |

## Features

- Marketing landing page (services, industries, process, contact)
- AI chat widget with lead qualification and scoring
- Contact form with HTML email delivery
- Lead capture to Supabase with recommendation engine
- Hot-lead notifications via n8n webhook

## Folder structure

```
src/
├── app/
│   ├── api/
│   │   ├── chat/       # AI conversation endpoint
│   │   ├── contact/    # Contact form + email
│   │   ├── lead/       # Chat lead submission
│   │   └── notify/     # Internal webhook trigger (optional)
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── chat/           # Chat widget UI
│   ├── layout/         # Header, Footer
│   └── sections/       # Landing page sections
└── lib/
    ├── ai/             # Conversation engine, prompts, Ollama
    ├── email/          # Nodemailer transporter + templates
    ├── leads/          # Extraction, scoring, types
    ├── notify/         # n8n webhook integration
    ├── solutions/      # Service recommender
    ├── supabase/       # Server admin client + types
    └── validation/     # Input sanitization + validation
scripts/
└── verify-email.mjs    # Gmail credential check
supabase/
└── migrations/         # Database schema
```

## Installation

```bash
git clone <repository-url>
cd flowops-assistant
npm install
cp .env.example .env.local
# Edit .env.local with your credentials
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

Copy `.env.example` to `.env.local`. **Never commit `.env.local`.**

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Yes | Public site URL (metadata, OG tags) |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anon key (public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Supabase service role (server only) |
| `EMAIL_USER` | Yes* | Gmail address for sending contact emails |
| `EMAIL_PASS` | Yes* | Gmail 16-character app password |
| `OLLAMA_URL` | No | Ollama API base URL (e.g. `http://localhost:11434`) |
| `OLLAMA_MODEL` | No | Model name (default: `llama3.1`) |
| `OLLAMA_TIMEOUT_MS` | No | LLM timeout in ms (default: `15000`) |
| `N8N_LEAD_WEBHOOK_URL` | No | Webhook for hot leads (score ≥ 80) |

\*Required for contact form email delivery. Chat works without Ollama (uses rule-based fallback).

## Supabase setup

1. Create a Supabase project.
2. Run the migration in `supabase/migrations/0001_initial_schema.sql` via the SQL editor.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` to `.env.local`.
4. Tables created: `leads`, `contacts`, `conversations`.

## Ollama setup (optional)

When `OLLAMA_URL` is set, the chat assistant uses a local LLM for richer responses. Without it, the rule-based fallback engine handles conversations.

```bash
# Install Ollama, pull a model, then:
OLLAMA_URL=http://localhost:11434
OLLAMA_MODEL=llama3.1
```

## Nodemailer / Gmail setup

1. Enable 2-Step Verification on the Gmail account.
2. Create an [App Password](https://myaccount.google.com/apppasswords).
3. Set in `.env.local`:

```env
EMAIL_USER=flowopsystems@gmail.com
EMAIL_PASS=your16charapppassword
```

4. Verify credentials:

```bash
npm run verify:email
```

Contact inquiries are delivered to **flowopsystems@gmail.com**.

## Build commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Start production server
npm run lint         # ESLint
npm run verify:email # Test Gmail SMTP credentials
```

## Production deployment (Vercel)

1. Push to GitHub and import the repo in Vercel.
2. Add all environment variables from `.env.example` in the Vercel project settings.
3. Deploy. API routes run as serverless functions on Node.js.
4. For Ollama in production, host Ollama on a reachable server or leave `OLLAMA_URL` empty to use fallback mode.

## API routes

| Route | Method | Purpose |
|-------|--------|---------|
| `/api/chat` | POST | AI conversation + Supabase message log |
| `/api/contact` | POST | Contact form → email + Supabase backup |
| `/api/lead` | POST | Chat widget lead submission + scoring |
| `/api/notify` | POST | Manual n8n webhook trigger (internal) |

## Troubleshooting

### Contact form returns 503

- Run `npm run verify:email` to test Gmail credentials.
- Ensure `EMAIL_PASS` is exactly 16 characters (no spaces).
- Use a Gmail App Password, not your regular password.

### Chat assistant gives generic responses

- Set `OLLAMA_URL` if you want LLM-powered replies.
- Without Ollama, the fallback engine still qualifies leads and recommends services.

### Supabase insert errors

- Confirm migration has been applied.
- Verify `SUPABASE_SERVICE_ROLE_KEY` is correct and server-side only.

### Build fails on TypeScript

- Run `npm run build` locally and fix reported errors before deploying.

## License

Private — FlowOps Systems.
