-- FlowOps Assistant - Initial Schema

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text,
  business_name text,
  industry text,
  email text,
  phone text,
  challenge text,
  recommended_solution text,
  lead_score integer default 0 check (lead_score between 0 and 100),
  source text default 'chat_widget',
  status text default 'new' check (
    status in ('new', 'contacted', 'qualified', 'meeting_scheduled', 'won', 'lost')
  ),
  created_at timestamptz not null default now()
);
create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_status on public.leads (status);
create index if not exists idx_leads_score on public.leads (lead_score desc);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  message text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_contacts_created_at on public.contacts (created_at desc);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  role text not null check (role in ('user', 'assistant', 'system')),
  message text not null,
  created_at timestamptz not null default now()
);
create index if not exists idx_conversations_session on public.conversations (session_id);
create index if not exists idx_conversations_created_at on public.conversations (created_at desc);

alter table public.leads disable row level security;
alter table public.contacts disable row level security;
alter table public.conversations disable row level security;
