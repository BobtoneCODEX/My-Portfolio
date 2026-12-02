# Eziwho Bobmanuel — Portfolio

A React + TypeScript portfolio rebuild, with a planned Supabase-powered content management system.

## Stack
- React and TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Supabase client

## Development
1. Install Node.js (LTS).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase Project URL and publishable key to `.env.local`.
5. Run `npm run dev`.

The private CMS is still under development. Never add a Supabase secret key or service-role key to frontend environment variables or commit them to GitHub. The `.env.local` file is ignored by Git.

## Supabase environment variables
- `VITE_SUPABASE_URL`: your project URL, without `/rest/v1/`.
- `VITE_SUPABASE_PUBLISHABLE_KEY`: the publishable key from Supabase API Keys.

Database schema, Row Level Security, storage policies and administrator provisioning will be added and tested in a later stage.

## Deployment
Configure the hosting provider to build with `npm run build` and publish the `dist` directory. Add the same two public environment variables in the hosting dashboard when backend integration is ready.
