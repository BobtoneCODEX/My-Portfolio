# Bobmanuel Portfolio

Responsive React + TypeScript + Vite portfolio with a Supabase-powered CMS.

## Run locally
1. Install Node.js 20+.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Add your Supabase project URL and anon key.
5. Run `npm run dev`.

## Connect Supabase
1. Run `supabase/schema.sql` in the Supabase SQL Editor.
2. Create your admin account under Authentication > Users.
3. Copy its UUID and run the bootstrap INSERT at the bottom of the SQL file.
4. Disable public sign-ups after admin setup.
5. Add the project URL and anon key to `.env`. Never use the service-role key in frontend code.

## CMS
Visit `/admin` to sign in. The dashboard supports profile editing, project creation/editing/publishing/deletion, skill management, media uploads, and reading contact messages. The public site displays published projects only.

## Notes
The first portfolio content is a starting point. Verify profile links and project descriptions before publishing. Contact form submissions are stored in Supabase.
