# AI Meets the Coordination Sphere

A 20-section visual course module on real, published applications of machine
learning and AI in coordination chemistry — built as a static site for
GitHub Pages, meant for a lecture, a lab-group discussion, or self-paced
reading in an undergraduate inorganic chemistry course.

**Live structure:** one continuous scroll of full-screen sections, navigable
by scrolling, arrow keys, the side dots (desktop), or the bottom bar (mobile).

## What's inside

- `index.html` — all 20 sections (markup + copy)
- `assets/css/style.css` — design system and layout
- `assets/js/visuals.js` — reusable inline-SVG diagram generators (octahedral
  complex, crystal-field splitting, neural-network diagrams, bar charts,
  pipeline diagrams)
- `assets/js/main.js` — scroll-spy navigation, progress bar, reveal-on-scroll,
  keyboard controls

No build step, no dependencies beyond two Google Fonts. Everything else is
vanilla HTML/CSS/JS, so it will run identically on GitHub Pages, any static
host, or opened straight from disk.

## Deploying to GitHub Pages

1. Create a new repository and push these files to the `main` branch
   (keep `index.html` at the repository root).
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`,
   branch `main`, folder `/ (root)`.
4. Save. GitHub will publish the site at
   `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## On the content

Every factual claim (numbers, dataset names, model types, error metrics) is
drawn from a published paper, preprint, or an official project page/repo —
each section carries an inline source line, and section 20 collects the full
reference list with links. A few numbers presented as *illustrative* rather
than paper-reported are labeled as such in their caption (e.g., the relative
speed-up bar in the "machine-learned potentials" section).

Two groups whose work anchors much of this module, if you want to point
students toward primary sources or a research group to follow:

- **Kulik group, MIT Department of Chemical Engineering** — `molSimplify`,
  RAC descriptors, spin-state and spin-crossover ML, generative ligand design.
- **Laboratory for Computational Molecular Design (Corminboeuf group), EPFL** —
  automated spin-state prediction workflows.

## Adapting it for your own course

- Swap the placeholder cover metadata (course name, date) in `index.html`,
  section `#s1`.
- Each section's accent color is set inline via `style="--accent:var(--cN)"`
  and is drawn from the real solution color of a textbook complex (see the
  comment block at the top of `style.css`) — reassign or extend the palette
  in `:root` if you add sections.
- To add a slide: copy a `<section class="slide">` block, give it a unique
  `id`, and it is automatically picked up by the navigation script — no
  changes needed in `main.js`.

## License

Course content and code: use and adapt freely for teaching. Cited papers and
datasets remain the property of their original authors and publishers;
respect their licenses when reusing data or figures directly.
