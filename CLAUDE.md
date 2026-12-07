# open-slide — Agent Guide

You are authoring **slides** in this repo. Every slide is arbitrary React code that you write.

## Hard rules

- Put your slide under `slides/<kebab-case-id>/`.
- The entry is `slides/<id>/index.tsx`.
- Put slide-specific images/videos/fonts under `slides/<id>/assets/`. For assets reused across decks or themes (logos, avatars), use the global `assets/` folder and import via `@assets/...`.
- Do **not** touch `package.json`, `open-slide.config.ts`, or other slides.
- Do not add dependencies. Use only `react` and standard web APIs.

## Which skill to use

- **Drafting a new deck** — use the `create-slide` skill. It walks through scoping questions, structure, and hand-off.
- **Applying inspector comments** (`@slide-comment` markers in a page) — use the `apply-comments` skill.
- **Creating or extracting a theme** — use the `create-theme` skill. Themes live as markdown under `themes/<id>.md` and are read by `create-slide` before authoring.
- **Resolving "this page" / "this element"** — when the user references the current slide or selection without naming it, consult the `current-slide` skill. It reads the dev server's `node_modules/.open-slide/current.json` to find which slide, page, and inspector-picked element they mean.
- **Writing a speech script / speaker notes** — use the framework's built-in feature: the `notes` export in the slide's `index.tsx`, index-aligned with the page array and shown in the presenter view. See the **Speaker notes** section of the `slide-authoring` skill. Never deliver a script as a markdown or text file.
- **Any other slide edit** — read the `slide-authoring` skill before writing. It is the technical reference for everything inside `slides/<id>/`: file contract, the 1920×1080 canvas, type scale, palette, layout, assets, self-review checklist, and anti-patterns. `create-slide` and `apply-comments` both defer to it for the *how*.

Keep this file short: hard rules only. All deeper guidance lives in the skills above.

## Updating skills

The skills above are managed by `@open-slide/core`. Do not edit them in place. To pull the latest versions:

```
pnpm up @open-slide/core
pnpm sync:skills
```

`pnpm dev` will also detect drift on startup and offer to sync. `pnpm sync:skills --dry-run` (via `pnpm exec open-slide sync:skills --dry-run`) previews changes without writing.

## This project: the ApneaEye talk

- One deck, `slides/apnea-eye/index.tsx`: an invited talk of 40 to 45 minutes for a general audience. Third version, 6 Dec 2026: 50 main pages that open with what sleep apnea is and why it matters (Nipun asked for that first), then backup pages with the method details and full tables.
- History of feedback from Nipun: the first version was "kiddish" (cartoon people, made-up sine waves, coloured cards); the second was "average" (too many lists and tables, read like a report). He pointed to the team's Google Slides deck `Apnea_Intro` as the model: big real visuals, moving clips, very few words.
- So: real material only, one idea per page, and a moving clip wherever the point is about breathing. Dark full-screen pages carry the clips; light pages carry numbers and paper figures. Detail goes to the backup section, not the main line.
- Sources of pictures: the paper's own figures (Overleaf `IMWUT_Nov_26_ApneaEye`, arXiv:2611.39743, copy in `paper/`); the vector system figure in `~/git/apnea/figures/apneaeye_architecture_v6.pdf`; real frames, signals and `g-*.gif` clips made by `scripts/make_figs.py` and `scripts/make_gifs.py` from the study clips in `~/git/apnea-OD/scratch`; and `t-*.mp4` clips and `hardware.jpg` taken from the `Apnea_Intro` deck (volunteer recordings at IIT Gandhinagar and one AIIMS patient clip). Third-party pictures in that deck (the airway illustration, stock photos) are not used.
- Every number is from the paper and the `D` const holds table values, but footnotes must not point at the paper (no "Table 4 of the paper"): Nipun and Ayush asked for those to go on 7 Dec 2026. A footnote says what the picture or number is, or cites the original source (Benjafield 2019, Parish 2009, Sia 2017, Garg and Garg 2026). Numbers from our own processing of one clip live in `assets/real.json` and are labelled as such on the slide.
- Style: plain literal titles that fit on one line, written to be spoken (first person, "we"), no em or en dashes, hairline tables and thin bars. Run the humanizer skill over new text.
- Colours have fixed meanings: blue airflow at the nose, orange chest effort, crimson blood oxygen, teal ApneaEye (camera), slate wired PSG sensors.
- Check: `npm run dev -- --port 5199`, then `PUPPETEER_FROM=$HOME/git/dl-teaching/ node scripts/shots.mjs shots/x` screenshots every page and reports overflow.
- Student review, 6 Dec 2026: the auto-detected nostril box in `real.json` (clip AP_01) sits on the cannula tube, not the nostrils. Nothing in the deck may use `real.box` or `real.top6`; nostril pictures come from the volunteer clip, where the box is right. Also from that review: say "unobtrusive", say an event is an apnea or a hypopnea, mention EEG arousals, and call the breathing-rate numbers median absolute errors.
- Deploy: GitHub Pages builds from `master` (the Pages environment only allows that branch). Push with `git push origin main main:master`.
- 7 Dec 2026: Nipun asked for more time on pictures of apnea itself (airway, tongue) and on what the hospital sensors measure. Added two airway pages (`airway-open.gif`, `airway-blocked.gif`, the animated illustration from `Apnea_Intro`) and three sensor pages that spotlight parts of `psg-patient.jpg`. The airway illustration is third party, credited on the slide to sleepapneatreatment.com (source given by Ayush).
- Videos use the `Clip` component (marks the element muted by hand, starts it, has a poster frame). Use it for any new mp4, never a bare `<video>`.
