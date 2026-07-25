/*
# Create estimate_requests table (single-tenant, no auth)

1. New Tables
- `estimate_requests`
- `id` (uuid, primary key)
- `name` (text, not null) — customer's full name
- `phone` (text, not null) — contact phone number
- `email` (text, not null) — contact email address
- `address` (text, not null) — property address for the roofing job
- `roof_type` (text, not null) — type of roof (residential, commercial, metal, etc.)
- `message` (text) — additional details from the customer
- `image_urls` (text[]) — optional uploaded image references
- `status` (text, default 'new') — tracking status of the request
- `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `estimate_requests`.
- Allow anon + authenticated INSERT only (public can submit estimates, cannot read).
- No SELECT/UPDATE/DELETE for anon — only insert is public.
*/

CREATE TABLE IF NOT EXISTS estimate_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  roof_type text NOT NULL,
  message text,
  image_urls text[] DEFAULT '{}',
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE estimate_requests ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_estimates" ON estimate_requests;
CREATE POLICY "anon_insert_estimates" ON estimate_requests FOR INSERT
TO anon, authenticated WITH CHECK (true);
