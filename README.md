# Muhammad Imran, portfolio

One page, built with Next.js and TypeScript, exported as static files.

## The idea

My job is checking whether what an AI says matches the real data. The site works the same way.
Pink ink is what was said, green ink is what is known, and where they agree they print as dark ink.
The opening asks visitors to find three wrong facts, and the name comes into focus as they do.
**Show sources** prints where each claim comes from beside it.

## Run it

```
npm install
npm run dev       # http://localhost:3000
npm run build     # writes the site to ./out
npm run preview   # serves ./out on http://localhost:4173
```

Upload the contents of `out` to any static host.

The CV and the eBay photos aren't in this repo, so a fresh copy builds without them. To add your own, use the paths under **Change the content**.

## Before publishing

Set your address, then build. This turns on the canonical link, sitemap and sharing image, which all need a full URL.
Put it in `.env.local`:

```
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Change the content

- `src/content/profile.ts` holds the opening text, chatbot examples, skills, eBay figures, roles and links, each with its source.
- `public/Muhammad-Imran-CV.pdf` is the CV people download. Replace the file and keep the name.
- `public/evidence` holds the photos of the eBay sales screens.
- `src/app/globals.css` starts with every colour, font and spacing value.
