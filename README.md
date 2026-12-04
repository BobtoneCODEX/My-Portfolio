# Bobmanuel Portfolio

React + TypeScript + Vite portfolio rebuild with a black-and-white visual system, responsive layouts, and a Supabase-backed content foundation.

## Local setup

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your Supabase project URL and anon key.
5. Run `npm run dev`.

## Supabase setup

1. Open the Supabase SQL Editor.
2. Run `supabase/schema.sql`.
3. Create the first admin user in Authentication.
4. Copy the user's UUID and insert it into `public.admin_users` using the bootstrap SQL comment at the bottom of the schema.
5. Disable public sign-ups in Supabase Authentication settings.
6. Keep the service-role key private. The frontend uses only the anon key and database RLS.

The public portfolio has preview content when Supabase is not configured. Once configured, it loads the profile, published projects, and skills from Supabase. The admin route is `/admin`.

## Current implementation status

- [x] React, TypeScript, Vite, Tailwind and Lucide foundation
- [x] Responsive monochrome public portfolio and subtle grid hero
- [x] Supabase client configured through environment variables
- [x] Initial database schema and RLS policies
- [x] Admin sign-in foundation and draft project creation/deletion
- [ ] Full profile editor, project editor, skills editor, experience/services modules
- [ ] Media library and upload workflows
- [ ] Contact form delivery and SEO/sitemap finishing
- [ ] Production build and end-to-end verification

Do not treat the remaining checklist items as completed yet.
