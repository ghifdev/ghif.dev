# Working on ghif.dev

A one-page personal site, built with Astro as static files. `README.md` covers setup and deployment.

**Read `TASTE.md` before changing how anything looks or reads.**

## Commands

- `npm run dev`: local server
- `npm run build`: type check, then build to `dist/`. Run it before every push. There are no other tests.

## Shipping

- Ghif has asked for changes to go straight to `main` for now, without pull requests.
- Every push to `main` goes live on https://ghif.dev in about a minute, so look at the change in a browser first, in both views, at 390 px and 1440 px wide.
- This repository is public. Keep private details, and anything an employer wouldn't want shared, out of files and commit messages.

## How it's put together

- `src/data/content.ts` holds jobs and projects. Other text is in its section's file in `src/components/`.
- There are two views on one page. `data-view` on `<html>` picks one, and the classes `lurker` and `recruiter` mark what shows only in that view. Recruiter is the default.
- Footnote numbers are set by hand, and footnote 5 mentions footnote 16. If you renumber, check both.
- Colors and the header height are variables in `src/styles/global.css`. Use `.key` for a coral phrase and `.link` for a link in the text.
- A job's `key` must match words in its `summary` exactly, or the build fails.

## Traps

- **Missing spaces:** Astro drops the line break between text and a tag on the next line, which once put "cankeep up" on the live site. Write `{' '}` at the end of the line, and check the text in the browser.
- **Scroll animations:** don't use the `animation` shorthand with `animation-timeline`. The minifier merges them into something browsers reject.
- **The big Chinese word:** its font file holds only those two characters. The README says how to make a new one.
- **Fixed header:** it covers the top of the page, so use `--header` when working out heights and scroll positions.

## Facts

Don't invent or round up results, numbers or job details. Ask Ghif. "Could save" and "saved" are different claims.
