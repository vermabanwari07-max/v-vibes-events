-- Optional Supabase / PostgreSQL Schema for V Vibes Events & Services
-- Run in your Supabase SQL editor if migrating or syncing to Supabase.

create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  reference_code text unique not null,
  name text not null,
  mobile text not null,
  email text not null,
  event_type text not null,
  event_date text default '',
  guest_count text default '',
  event_location text default 'Jaipur, Rajasthan',
  required_services text not null,
  budget text default '',
  message text default '',
  source_page text default 'website',
  status text default 'New Enquiry',
  admin_notes text default '',
  email_ack_status text default 'pending',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.vendors (
  id bigint generated always as identity primary key,
  business_name text not null,
  owner_name text not null,
  contact_person text not null,
  mobile text not null,
  whatsapp text not null,
  email text not null,
  city text not null,
  business_address text not null,
  category text not null,
  services_offered text not null,
  experience text not null,
  social_link text default '',
  portfolio_url text default '',
  description text not null,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  featured boolean default false,
  admin_notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table if not exists public.owners (
  id bigint generated always as identity primary key,
  full_name text not null,
  designation text not null,
  bio text not null,
  photo_url text default '/images/owner-placeholder.svg',
  phone text not null,
  email text not null,
  whatsapp text not null,
  display_order int default 1,
  is_active boolean default true,
  updated_at timestamptz default now()
);

create table if not exists public.gallery_items (
  id bigint generated always as identity primary key,
  title text not null,
  category text not null,
  media_type text not null check (media_type in ('image', 'video')),
  media_url text not null,
  thumbnail_url text default '',
  caption text default '',
  event_location text default 'Jaipur, Rajasthan',
  featured boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id bigint generated always as identity primary key,
  client_name text not null,
  event_type text not null,
  event_location text default 'Jaipur',
  rating int default 5,
  quote text not null,
  is_published boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz default now()
);
