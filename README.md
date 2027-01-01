# ghif.dev

Personal website of Ghif, at [ghif.dev](https://ghif.dev).

One page with two views: a straightforward one for recruiters, and a footnoted one for everyone else.

## Design

[ghif.dev mockups](https://claude.ai/artifact/PW1kyUUgYttsHiJ5KMRdEG) (private link). The current direction is on the **Footnotes** page.

## Development

Built with [Astro](https://astro.build) as a static site. Needs Node 22.23.4 or later.

```bash
npm install
npm run dev      # local server with live reload
npm run build    # type check, then build to dist/
npm run preview  # serve the built site
```

- Jobs and projects, with their footnotes, are in `src/data/content.ts`. Everything else is written in its section's file in `src/components/`.
- Anything with the class `lurker` or `recruiter` shows only in that view. `?view=lurker` opens the footnoted one.
- The big Chinese word uses a font file holding only its two characters. To change the word, make a new subset of Noto Serif SC Bold with `pyftsubset <font> --text=<word> --flavor=woff2`.

## Deployment

Every push to `main` deploys to [ghif.dev](https://ghif.dev) on Cloudflare Workers, which builds with `npm run build` and deploys with `npx wrangler deploy`. The settings are in `wrangler.jsonc`.

It also deploys a copy to GitHub Pages through `.github/workflows/pages.yml`. In the repository settings, the Pages source has to be set to **GitHub Actions**.

## Still to do

- Link Detective Vesper once it opens
