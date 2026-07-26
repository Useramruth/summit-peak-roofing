# Summit Peak Roofing

The marketing website for Summit Peak Roofing, a Dallas–Fort Worth based roofing company serving homeowners and businesses across Texas. The site presents the company's services, credentials, project gallery, customer testimonials, financing options, and a free estimate request form that stores submissions in a Supabase database.

## Features

- **Hero** — bold landing section with trust badges (licensed, insured, 24/7 emergency) and primary calls-to-action.
- **Services** — roof replacement, roof repair, storm damage, commercial roofing, metal roofing, and drone-assisted roof inspection.
- **Why Choose Us** — differentiators and lifetime workmanship guarantee.
- **Stats** — key company metrics and track record.
- **Gallery** — showcase of completed roofing projects.
- **Testimonials** — verified customer reviews.
- **Financing** — available payment and financing options.
- **AI Assistant** — in-page assistant to help answer common roofing questions.
- **Free Estimate Form** — captures name, phone, email, property address, roof type, message, and optional roof photos, then saves the request to the `estimate_requests` table in Supabase. Submissions are protected with Row Level Security so the public can submit but not read records.
- **Footer** — contact details, navigation, and emergency phone line.

## Tech Stack

- **Framework:** Next.js 13 (App Router) with React 18 and TypeScript
- **Styling:** Tailwind CSS with a custom design system (navy / orange theme), shadcn/ui components, and Framer Motion animations
- **Icons:** lucide-react
- **Backend:** Supabase (Postgres database) for estimate request storage
- **Hosting:** Netlify (via `@netlify/plugin-nextjs`)

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts automatically in this environment — do not run `npm run dev` manually.

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production bundle |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler in check mode |

## Project Structure

```
app/                      Next.js App Router pages and global styles
components/site/          Marketing site sections (Hero, Services, EstimateForm, etc.)
components/ui/            shadcn/ui primitive components
hooks/                    Custom React hooks
lib/                      Shared utilities and Supabase client
supabase/migrations/     Database migrations and RLS policies
```

## Database

Estimate requests are stored in the `estimate_requests` table. The migration in `supabase/migrations/` creates the table and enables Row Level Security with an insert-only policy so visitors can submit requests without exposing existing records.
