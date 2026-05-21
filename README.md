# Make LinkedIn Weird — Website

A zine-flavored marketing site for the *Make LinkedIn Weird* cohort. Built so it doesn't look like every other AI-generated SaaS landing page.

- Next.js 16 (App Router) + TypeScript + Tailwind v4
- Custom theme tokens (paper cream, ink, pink, blue, yellow) — no gradients
- Editorial typography pair: Fraunces (display) + Space Grotesk (sans) + Caveat (hand) + JetBrains Mono
- Hand-drawn SVG accents (marker underlines, scribbles, stars, bursts, arrows)
- Polaroid-style testimonials, marquee tickers, asymmetric magazine grids
- `/api/subscribe` route handler for the email capture form

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Email capture

The form posts to `app/api/subscribe/route.ts`.

- In **production**, set `SUBSCRIBE_WEBHOOK_URL` to your list provider's webhook
  (Buttondown / ConvertKit / Loops / Zapier / etc). The handler POSTs
  `{ email, name, source }` to that URL.
- In **development** (no env var set), submissions are appended to
  `.subscribers.local.jsonl` in the project root so you can test the form
  end-to-end without external services. That file is git-ignored.

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo. Framework
   preset: **Next.js**. No build overrides needed.
3. (Optional) Add `SUBSCRIBE_WEBHOOK_URL` in Project Settings → Environment Variables.
4. Deploy. Vercel will give you a `*.vercel.app` URL immediately; add a
   custom domain whenever.

## Project structure

```
app/
  layout.tsx             root layout — fonts, metadata
  page.tsx               composes the marketing page
  globals.css            theme tokens, paper texture, marquee + wobble animations
  api/subscribe/route.ts POST handler for email capture
  components/
    chrome.tsx           Masthead, Marquee, MarqueePink, Footer
    hero.tsx             "Make LinkedIn weird again." hero
    boring.tsx           "LinkedIn is boring." pull-quote spread
    benefits.tsx         numbered editorial list
    stories.tsx          polaroid testimonial wall
    results.tsx          fake LinkedIn analytics charts with margin notes
    details.tsx          "what's in the box" + course details flyer
    faq.tsx              Q&A column
    signup.tsx           email form (client component)
    decor.tsx            SVG accents — MarkerUnderline, Scribble, Star, etc.
```

## Editing copy

All copy lives in the component files. To change the cohort dates, edit
`app/components/details.tsx`. To change testimonials, edit
`app/components/stories.tsx`. To change FAQ, edit `app/components/faq.tsx`.

## Design intent

If you find yourself adding rounded-2xl cards, lavender→pink hero gradients, or
"Built with ❤︎" floating-orb hero sections, you have wandered off the
reservation. Slow down, breathe, and go look at the founder's LinkedIn banner.
