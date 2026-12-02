# AI Design Audit

A 15-minute self-audit for school teams, built for *Wiring the Intellectual Pilot: A Whole-School Framework for AI Literacy* (Miss Porter's School Professional Development Symposium, December 2026).

Participants work through five steps:

1. Place real assignments on four responses to AI (make it impossible, redesign, allow within boundaries, allow open use).
2. Place the school on ten dimensions along the Explorer, Evolver and Trailblazer paths.
3. Mark how well each of five pillars is built in each grade band, PreK–12.
4. Plan backward to one early win, with a prepared answer to the first "yes, but…".
5. Read the results, copy a summary, or print or save it as a PDF.

Everything runs in the browser. Nothing a participant enters is sent anywhere; answers are kept only in that browser's local storage so a refresh doesn't lose work.

## Publish with GitHub Pages

1. Create a new **public** repository (for example, `ai-design-audit`). Leave it empty.
2. Upload the contents of this folder to the repository root: `index.html`, `README.md`, `.nojekyll` and the `assets` folder. On github.com you can drag them into **Add file → Upload files**; `.nojekyll` is a hidden file, so upload it separately if your computer hides it.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose **main** and **/ (root)**, and save.
4. After a minute or two, the page is live at `https://<account>.github.io/<repository>/`.
5. Open that URL on a phone and a laptop, run through all five steps, and test **Print or save as PDF** before the session.

For the session slides, make a QR code and a short link that point to that URL.

## Editing the content

All wording lives in `assets/content.js`: the four options, the ten dimensions and their descriptors, the research notes, the pillars and grade-band examples, and the "yes, but…" concerns. Edit it directly; there is no build step. `assets/app.js` holds the behavior and `assets/styles.css` the Ravenscroft styling.

## Sources

- Explorer, Evolver and Trailblazer paths: Ian Symmonds.
- Backward design and "think big, start small, go for an early win": Jay McTighe, *Schooling by Design*.
- Five Pillars and grade-band examples: adapted from Ravenscroft School's PreK–12 AI Literacy Scope and Sequence 26–27.
- Research notes: drawn from Louis Tullo's doctoral coursework at the University of North Carolina at Chapel Hill (EDUC 858 and EDUC 893, 2026). Verify citations before reuse.

## License

Released under CC0 1.0 Universal (see `LICENSE`): anyone may copy, adapt and reuse this tool without asking. Attribution to Ravenscroft School is appreciated but not required.

CC0 does not cover trademarks. Ravenscroft® and the Ravenscroft shield are registered trademarks of Ravenscroft School and may not be used to imply endorsement; remove them from any adapted version.
