# Eziwho Bobmanuel — Portfolio

A React + TypeScript portfolio rebuild, with a planned Supabase-powered content management system.

## Stack
- React and TypeScript
- Vite
- Tailwind CSS v4
- Lucide React
- Supabase client (integration configuration scaffolded)

## Development
1. Install Node.js (LTS).
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Run `npm run dev`.

The public portfolio currently uses carefully selected starter content. The private CMS is not connected yet. Do not add a service-role key to frontend environment variables.

## Supabase setup
Add the Supabase project URL and public anon/publishable key to the local environment only after the Supabase project is created. Database schema, Row Level Security, storage policies and administrator provisioning will be added and tested in a later stage.

## Deployment
Configure the hosting provider to build with `npm run build` and publish the `dist` directory. Add the same public Supabase environment variables in the hosting dashboard when backend integration is ready.
