/*
# Tighten RLS INSERT policy on estimate_requests

## Problem
The existing `anon_insert_estimates` policy used `WITH CHECK (true)`, which
is flagged as unrestricted access — any anon client could insert any row,
including garbage data or rows with a manipulated `status` field.

## Change
Replace the always-true check with concrete field-level constraints:
- `name`    must be non-empty and ≤ 200 characters
- `phone`   must be non-empty and ≤ 30 characters
- `email`   must match a basic email pattern and be ≤ 254 characters
- `address` must be non-empty and ≤ 500 characters
- `roof_type` must be non-empty and ≤ 100 characters
- `status`  must be exactly 'new' (prevents callers from forging other statuses)

This keeps the form fully public while rejecting obviously invalid or
malicious payloads at the database level.
*/

DROP POLICY IF EXISTS "anon_insert_estimates" ON estimate_requests;

CREATE POLICY "anon_insert_estimates" ON estimate_requests
FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(trim(name))      BETWEEN 1 AND 200
  AND char_length(trim(phone)) BETWEEN 1 AND 30
  AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND char_length(email)       <= 254
  AND char_length(trim(address)) BETWEEN 1 AND 500
  AND char_length(trim(roof_type)) BETWEEN 1 AND 100
  AND status = 'new'
);
