-- Run this SQL in your Supabase SQL Editor to store contact form submissions permanently
create table if not exists public.contact_messages (
  id uuid primary key,
  name text not null,
  email text not null,
  subject text not null default 'Portfolio Inquiry',
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
