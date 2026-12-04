# FixMe landing page

The public marketing site for FixMe: what FixMe is, its services, how it works,
FixMe for business, and FAQs. Every action links into the FixMe app
(chat, request form, tracking, business and staff sign-in).

**Stack:** Next.js 15 (App Router, static export) · TypeScript · plain CSS
(`app/globals.css`, brand tokens matching the FixMe app) · `motion` for animation · Inter ·
`@tabler/icons-react`.

## Run

```bash
npm install
npm run dev        # http://localhost:3100
npm run build      # static site in out/
npm start          # serve out/ on :3100
```

## Configuration

Copy `.env.example` to `.env.local`. Both values are baked in at build time.

| Variable | Default | What it is |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | `https://fixmeweb.com` | Where the FixMe app lives; every button links there (`lib/links.ts`) |
| `NEXT_PUBLIC_SITE_URL` | `https://fixmeweb.com` | This site's own URL, for social share images |
| `NEXT_PUBLIC_API_URL` | _(empty)_ | The FixMe platform API (`…/api/v1`) the sign-up form posts to. Empty = local preview that sends nothing. This site's origin must be in the API's `FRONTEND_URL` |

## Where things are

- `app/page.tsx` — page layout and sections
- `app/globals.css` — styles and responsive breakpoints (1024 / 860 / 640px)
- `components/SiteHeader.tsx` — sticky header with mobile menu
- `components/Hero.tsx` — headline word cycler, 3D-tilt job card that plays through its stages
- `components/motion.tsx` — FadeIn, ScrollProgress, MagneticLink, SpotlightCard (all respect reduced motion)
- `components/ServicesCarousel.tsx` — 3D coverflow of the services: loops, auto-rotates (pauses on hover/focus, off with reduced motion), arrows, ← → keys, swipe/drag, dots, click a side card to bring it forward
- `components/HowItWorks.tsx`, `ScrollText.tsx`, `Faq.tsx` — scroll-linked timeline and text, animated accordion
- `components/ThemeToggle.tsx` + `lib/theme.ts` — light/dark toggle: follows the system setting until the visitor picks one (saved as `fixme-theme` in localStorage), applied before first paint; colours are tokens on `:root` / `:root[data-theme="dark"]` in `globals.css`
- `app/signup/page.tsx` + `components/SignupForm.tsx` — focused FixMe for business sign-up form (validation, success screen). `submitBusinessSignup()` in `lib/signup.ts` posts to the platform's `POST /public/business-signups`, which saves the request and notifies the FixMe Admins
- `components/SiteHeader.tsx`, `SiteFooter.tsx` — shared by every page
- `lib/content.ts` — services, steps, FAQ and other copy

Keep "R JAY Constructions" out of user-facing text, as in the FixMe app.
