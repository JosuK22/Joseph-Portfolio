# Joseph K Anoj — Portfolio

Retro phosphor-terminal portfolio. Static [Astro](https://astro.build) site, served at **josephk.dev**.

## Run it

```bash
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  layouts/Base.astro      # <head>, fonts, global.css, scanline overlay, skip link, boot flag
  pages/index.astro       # composes the sections
  components/             # Nav, Hero, About, Skills, Experience, Projects, Education, Contact, Footer
  data/                   # skills.ts, experience.ts, projects.ts  (content as data)
  scripts/
    hero-particles.ts     # the portrait-as-particles canvas in the hero
    secrets.ts            # easter-egg triggers (loads arcade.ts on demand)
    arcade.ts             # snake / breakout / invaders
    terminal.ts           # the ctrl+K command palette
  styles/global.css       # design tokens + all styling + responsive
public/
  favicon.svg             # phosphor terminal glyph
  og.png                  # social link-preview card (1200x630)
  resume.pdf              # the live CV download — see below
  images/                 # joseph-retro-clean.png (particle source)
  sounds/                 # UI click + form-success blips
resume/
  resume.html             # source of the live CV — see below
  Joseph-K-Anoj-CV.pdf    # built from it; copied to public/resume.pdf
  build-resume.mjs        # renders resume.html -> a PDF via headless Chrome
emailjs/
  notification-template.html   # EmailJS template source (git-ignored, local only)
```

## Editing content

Nearly all copy lives as data, not markup:

- **Skills** — `src/data/skills.ts`. Groups render in order; add items freely.
  Keep `stack.txt` in `src/scripts/terminal.ts` roughly in sync (the shell prints it).
- **Experience** — `src/data/experience.ts`.
- **Projects** — `src/data/projects.ts`. The section is a progressive-disclosure
  archive: `[ personal ]` / `[ client ]` tabs, and a collapsed card showing only
  `name`, `tagline`, `type`, `status`/`year` and `tags` (2–4 technologies). Every
  other field renders after a click, and only when it has a value — so add
  `built`, `features`, `architecture`, `context` or `nextRelease` where a project
  has one, and leave them out where it does not. Counts and index numbers come
  from the arrays, `featured: true` gives one project a slightly stronger card,
  and `live` / `repo` / `npm` / `docs` set to `null` or omitted hide that link.

## Resume

One CV for roles in India and abroad, generated from HTML:

```
resume/resume.html            <- the source of truth; edit this
resume/Joseph-K-Anoj-CV.pdf   <- built from it
public/resume.pdf             <- the same file; this is what ships
```

```bash
node resume/build-resume.mjs             # rebuild the PDF in resume/ only
node resume/build-resume.mjs --publish   # also update public/resume.pdf
```

It must stay two pages (the script warns otherwise). When a fact changes, change it in the CV
first, then in `src/data/`, the `about` section and `src/scripts/terminal.ts`.

`resume/Joseph-K-Anoj-CV-submitted-2026-12.pdf` is the version sent to a job in December 2026,
kept for reference. The two `Frontend-*-CV.pdf` files are older and no longer shipped.

The PDF is served at `/resume.pdf` so existing links keep working; the download buttons and the
terminal's `resume` command set `download=` so it saves as `Joseph-K-Anoj-CV.pdf`.

These constraints keep it ATS-parseable and are documented in the stylesheet header too:

| Never | Because |
|---|---|
| `letter-spacing` on headings | extracts as `S U M M A R Y` |
| `::before` / `::after` separators | renders, but lands unpredictably in the content stream |
| `text-align: justify` | variable word spacing makes extractors add/drop spaces |
| grid or multi-column content | scrambles reading order; skills are plain `Label: value` text |
| tables, images, text boxes | the classic ATS parse failures |

## Contact form

Submissions go through [EmailJS](https://www.emailjs.com) — no backend needed for a static
site. The service / template / public-key IDs sit at the top of `src/components/Contact.astro`
and are passed to the form as data attributes. EmailJS public keys are meant to be
client-visible; restrict allowed origins in the EmailJS dashboard rather than trying to hide
the key. Mail lands at josephkanoj@gmail.com without the address appearing in the page
source. A honeypot field catches naive bots, and if the IDs are ever blanked the form
degrades to a friendly "email me directly" message.

## Theme tokens

All colors live as CSS custom properties at the top of `src/styles/global.css`
(`--bg`, `--panel`, `--border`, `--text`, `--muted`, `--accent`, `--link`, `--link-hover`).
Bright green `--accent` is reserved for the name and section headers; amber `--link` is the
only interactive color. Adjust there to retune the whole site.

The palette is **three colours, and only three**: the black of the tube, phosphor green and
amber. Everything else is a shade of one of them — errors and warnings use `--warn` (amber),
and the window dots are amber / pale green / green rather than a traffic light. Don't add a
fourth hue.

## Easter eggs

Three games hide on the page, each behind its own trigger (see `src/scripts/secrets.ts`).
`ctrl` + `K` opens a real shell — `help` lists the ordinary commands and admits the games
exist without naming them. The arcade bundle is dynamically imported, so it costs nothing
until something is found.

## Notes

- Ships **zero framework JS** — the runtime is a nav toggle, the form handler, the particle
  canvas, and the easter eggs.
- Everything animated respects `prefers-reduced-motion`, including the boot sequence, the
  scroll reveals, and the blinking cursor.
- Nav collapses to a hamburger at 1020px; the main layout breakpoint is ~720px.
- UI click sounds are on by default; the nav's `sfx` key turns them off and the choice is
  remembered (`localStorage` → `<html data-sound>`, wired in `Base.astro`).
- A link with a section hash (`josephk.dev/#projects`) skips the boot intro and lands there.
- The `about` section's readout and stat tiles only restate facts that live in `src/data/`
  or the CV — keep them in step when those change.

## Deploy

Push to GitHub, then import the repo into Netlify / Vercel / Cloudflare Pages. They auto-detect
Astro (build `npm run build`, output `dist`). Point `josephk.dev` at the host and you're live.
