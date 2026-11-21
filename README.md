# Vrushahi Group — corporate website

A rebuild of the Vrushahi Group site: React (Vite, plain JavaScript) frontend and a
Node.js + Express API for the Contact and Career forms.

Requirements, content and the legacy extraction live in
[`docs/VRUSHAHI-PRD-SOURCE.md`](docs/VRUSHAHI-PRD-SOURCE.md) — that document is the
source of truth for copy and behaviour.

```
frontend/   React 19 + Vite 8 + Tailwind v4 + React Router 7 + Framer Motion
backend/    Express 4 API — contact + career endpoints
docs/       PRD and legacy-site extraction
```

## Running it

Two terminals:

```bash
cd backend  && npm install && npm run dev    # http://localhost:5000
cd frontend && npm install && npm run dev    # http://localhost:5173
```

Both read a `.env`; copy `.env.example` in each directory to get started. The API
defaults to `MAIL_PROVIDER=console`, which prints submissions to the terminal
instead of emailing them, so the forms work end to end with nothing configured.

## Managing content

Everything the public website shows comes from MongoDB and is edited in the
admin panel (`/admin`). Nothing is hardcoded in the frontend.

- **Admin → Site Content**: company name, logo, phone, email, address, map,
  social links, copyright, menu labels and mega-menu grouping, home page (hero,
  featured cards, Our Experience), the call-to-action band, all About pages,
  Group page, Contract Farming, Career and Contact page text, Privacy Policy and
  Terms. Every image field has an upload button.
- **Admin → Divisions Manager**: add, edit, reorder or delete divisions,
  including images, cluster, sections and sub-page links. A new division
  appears in the home grid, mega-menu, mobile drawer, footer and `/group`
  automatically. A division in a cluster that the mega-menu doesn't list shows
  up under a "More" column until you add it in Site Content → Navigation.

Text fields accept `{count}`, which is replaced with the live number of divisions.

The frontend loads all content in one request (`GET /api/content`) and caches
the last response in the browser so repeat visits render instantly.

**Defaults.** On every start the API fills in any missing content sections from
`backend/src/content/` (insert-only: it never overwrites anything saved in the
admin). `npm run seed` does the same and also creates the default admin user
if none exists. It never resets an existing password or deletes divisions.

## Checks

```bash
cd frontend && npm run build   # production build
cd frontend && npm run lint    # oxlint
cd frontend && npm run smoke   # renders all 27 routes, asserts one <h1> each
```

`npm run smoke` also guards the legacy homepage bug where three grid tiles
linked to the wrong division (PRD A9.2).

## Still needed from the client

See the end of the build notes, or search the codebase for `TODO(B11`:

```bash
grep -rn "TODO(B11" frontend/src backend/src backend/.env.example
```
