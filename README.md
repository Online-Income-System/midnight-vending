# Midnight Vending — Website (v1, front-end)

Smart vending machines for 19+ venues. This is a **v1 front-end build** — a value-add
demo to show Pranav before the project is greenlit. Same stack as the Science of
Selling site, trimmed to front-end only.

## Quickest way to see it

Open **`preview.html`** in any browser (double-click). It's a single self-contained
file — full design, working menu and form — no install needed. This is the file to
send Pranav.

## The real project

Built on the same infrastructure as Science of Selling:

- **React 19 + TypeScript + Vite** (`vite-react-ssg` — static-generated, SEO-friendly)
- **Tailwind CSS v4**, **Lucide** icons, **Motion** for animation
- **Netlify**-ready static build

Run it live:

```bash
npm install
npm run dev      # http://localhost:3000  — full experience
npm run build    # static output in /dist (deploy to Netlify)
```

Note: a built `vite-react-ssg` site must be **served** (the dev/preview server or
Netlify), not opened from `file://` — browsers block ES-module loading over `file://`,
so the animations won't run. Use `preview.html` for double-click viewing.

## What's intentionally left for later

- **No backend.** The venue inquiry form is UI-only — on submit it shows a success
  state but sends nothing. Wire it to a Netlify function + Supabase (+ Resend email)
  when greenlit, exactly like the Science of Selling assessment/lead flow.
- **No Stripe.** Not needed for a lead-gen site; the stack makes it easy to add.
- **Placeholder copy & brand.** Colours and vibe match the Instagram creative. Real
  wording, logo file, compliance claims, domain, and contact details to be finalised
  with Pranav. Province-agnostic for now (no SK/BC named).
- **Logo** is a text wordmark (`src/components/Logo.tsx`) until the real neon
  palm/skyline mark is supplied — drop it in `/public` and swap the component.

## Structure

```
src/
  App.tsx            routes (Home, Contact)
  Layout.tsx         Navbar + Footer + ScrollToTop
  index.css          neon-on-black design system (@theme tokens)
  components/        Navbar, Footer, Logo, Section, SEO, VendingMachine, InquiryForm
  pages/             Home.tsx (the landing page), Contact.tsx
preview.html         self-contained one-file demo (send this to Pranav)
```
