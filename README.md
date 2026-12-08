# Juan Manuel Fernández — Engineering Portfolio

A static professional portfolio for a Simulation Software Engineer specialising in Unreal Engine, C++, real-time 3D and software architecture. Built with Astro 7, strict TypeScript and plain CSS. No UI framework, backend, database, external fonts or animation library.

The home page highlights **ThermalSimulation**, **Modern Send2UE** and **VTuber Lab**, all **In Development**. Five additional proposals remain **Planned** in the project index. The supporting **Technical Art** section shows original Mustang GT 2015 and MP40 renders from ArtStation. The galleries switch between recorded images; they do not simulate thermal behaviour or render an interactive 3D model.

Modern Send2UE and VTuber Lab were reviewed from their public GitHub READMEs; ThermalSimulation was reviewed from the owner's local ThermalBufferLab documentation and existing captures. This is a curated snapshot, not an automatic GitHub/ArtStation feed. Sources and capture provenance are recorded in `docs/content-sources.md`.

## Requirements and local development

- Node.js **24 LTS**, version 24.15.0 or newer (see `.nvmrc`). Node 19 is not supported.
- npm 9.6.5 or newer; npm 12.2.3 is used by deployment.
- Run commands from this directory, the one containing `package.json`.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Astro, normally `http://localhost:4321`. To work in VS Code, open this folder directly. The Astro VS Code extension is optional.

```sh
npm run check      # Astro and TypeScript diagnostics
npm run build      # Production files in dist/
npm run test:site  # Validate the existing build
npm run validate   # Run all three in order
npm run preview    # Serve the production build locally
```

The build is static; you do not need Node on the hosting server. Do not open `dist/index.html` through `file://`: use `npm run preview` so root-relative URLs resolve correctly.

If Astro telemetry cannot write to your user configuration directory, set `ASTRO_TELEMETRY_DISABLED=1`. This is not required for normal development. During initial authoring, an isolated Node 24 runtime was used outside this project because the system had Node 19. That runtime is not a project dependency; install Node 24 LTS for everyday use.

## Structure

```text
.github/workflows/deploy.yml  Validation and GitHub Pages deployment
public/                      Files copied unchanged to the build
  documents/                 CV PDF
  images/                    Public images and SVG diagrams
  videos/                    Videos and caption tracks
src/
  components/                Shared page sections and project cards
  content/projects/          One Markdown file per project
  content.config.ts          Typed project schema and validation
  data/                      Profile, experience, skills and visual-work gallery
  layouts/MainLayout.astro   Shared HTML, navigation and SEO
  pages/                     Static routes and project detail template
  styles/global.css          Tokens, components and responsive layouts
scripts/verify-build.mjs      Static output checks
docs/project-template.md      Copyable project authoring template
```

## Edit personal information

Edit `src/data/profile.ts`. The name, title, introductory description and contact details are centralised here. Leave unavailable fields as empty strings:

```ts
linkedin: '',
email: '',
cv: '',
```

Empty values produce explanatory text, never dummy links. Set `email` to the address only (without `mailto:`). `linkedin` and `artstation` contain the supplied public profile URLs. ArtStation appears last in Contact as a supporting technical-art and 3D portfolio. Profile thumbnails are not included until images are selected by the owner.

Long-form About text lives in `src/pages/about.astro`. Page-specific titles and descriptions are passed to `MainLayout` in each page.

Edit roles and responsibilities in `src/data/experience.ts`. The array order determines the professional timeline order. Dates are intentionally omitted because none were supplied. `secondary: true` gives freelance experience less visual emphasis.

Edit `src/data/skills.ts` to add or remove technology categories and items. Docker, Jenkins and CI/CD are grouped as engineering tools.

## Add a project

1. Copy `docs/project-template.md` into `src/content/projects/your-project.md`.
2. Edit the YAML between the opening `---` lines.
3. Write the technical documentation below the YAML.
4. Run `npm run validate`.

The filename becomes the URL: `your-project.md` produces `/projects/your-project/`. No component or routing edits are needed. Keep filenames lowercase and hyphenated. Renaming a file changes its public URL.

Required fields are `title`, `description`, `category` and `technologies`. `order` controls sorting. `featured: true` adds the project to the home page.

Supported categories:

- Simulation
- Unreal Engine Systems
- Rendering & Graphics
- Tools & Plugins
- Geospatial

Categories are validated in `src/content.config.ts`. Add a category there if necessary; project filters are generated from the actual content.

Supported statuses are `Planned`, `In Development` and `Published`. Choose statuses based on actual progress. **Published requires a public `repository` or `evidence` URL**, enforced at build time. The schema checks URL presence and syntax, not the truth of claims or network availability; review the destination yourself before publishing.

The documentation template includes Overview, Problem / Objective, Architecture, Technologies, Implementation Details, Technical Challenges, Performance & Results, Screenshots & Videos, Repository / Source Code, and Lessons Learned. Every level-two heading automatically appears in the page index.

## Code, images, diagrams and video

Fenced code blocks are highlighted at build time with Shiki. For example:

````md
```cpp
// An original illustrative snippet, not employer code.
struct SimulationStep {
    double deltaSeconds;
};
```
````

Use original/licensed assets only. The geometric home illustration is decorative SVG authored for the site, not a project screenshot.

For an optimised cover, put an image next to the Markdown file (or in a sibling assets folder) and add a relative path:

```yaml
cover: ./assets/my-project.webp
coverAlt: "Describe what is actually visible in this image"
```

Astro's image component generates the cover output at build time, sets dimensions and lazy-loads it. `coverAlt` is required when a cover is specified. Cover images are optional. ThermalSimulation uses an actual laboratory preview; Modern Send2UE has no fabricated screenshot.

For a project gallery, add `gallery` entries to its Markdown frontmatter. Each entry takes a relative `src`, descriptive `alt`, short selector `label` and factual `caption`:

```yaml
galleryNote: "Recorded development captures, not a live simulation."
gallery:
  - src: ../../assets/my-project/scene.png
    alt: "Describe the actual scene"
    label: "Scene"
    caption: "Explain what this recorded view demonstrates."
```

The gallery works without JavaScript as a sequence of images. With JavaScript, keyboard-operable thumbnail buttons select a view and announce its caption. It does not autoplay. Images are served locally as optimised WebP with responsive sizes. Update `src/data/visualWork.ts` to replace the supporting ArtStation images, captions or original project link. Images live in `src/assets/artstation/`; thermal captures live in `src/assets/thermal/`. Future folders of photographs can use the same structure.

Body images can reference local files with Markdown. Public files are copied without transformation, so optimise them before adding:

```md
![Architecture diagram with component responsibilities](/images/my-project-architecture.svg)
```

For explicit lazy loading and dimensions in Markdown:

```html
<img src="/images/my-project.webp" alt="A meaningful description" width="1200" height="675" loading="lazy" decoding="async" />
```

Diagrams can be your own SVG/PNG images or text diagrams in fenced blocks. Mermaid is not shipped; export a diagram to SVG and embed it. Animated GIFs can be embedded as images, but prefer a user-controlled MP4/WebM video for size and motion accessibility. Avoid automatically playing or continuously looping content.

Put a video in `public/videos/`, then configure:

```yaml
video: /videos/my-project.mp4
videoCaption: "Explain the demo and its limitations."
videoCaptions: /videos/my-project.en.vtt
```

The detail template uses native controls and `preload="none"`; it does not autoplay. Supply WebVTT captions for spoken audio and a descriptive text equivalent. Alternatively, embed a native `<video controls preload="none">` block directly in Markdown. Don't add paths until those files exist: local references are checked by `test:site`.

## Add or update the CV

1. Place your PDF at `public/documents/juan-manuel-fernandez-cv.pdf`.
2. Set `cv: '/documents/juan-manuel-fernandez-cv.pdf'` in `src/data/profile.ts`.
3. Run validation and check the download locally.

Replace the PDF at the same path for later updates. No placeholder PDF is included. The initial download control displays “Coming soon” and is not an active link.

## GitHub Pages deployment

The project is configured for **https://sparda15.github.io**, using the user repository **Sparda15/Sparda15.github.io**. `site` is the public origin and `base` is `/`. Do not add `/Sparda15.github.io` as a base path.

The public source repository is [Sparda15/Sparda15.github.io](https://github.com/Sparda15/Sparda15.github.io). The workflow publishes changes to `main` after validation. The site can be updated after publication by editing the data, Markdown or components, validating locally, and pushing the reviewed changes.

To configure or reproduce deployment:

1. Review the content, add the missing contact information/CV, and run `npm run validate`.
2. Open or clone your `Sparda15/Sparda15.github.io` repository. Inspect any existing files before merging. Copy **the contents of this project folder** into the repository root, including `.github`, `.gitignore`, `.nvmrc` and `package-lock.json`. Do not nest the project under `outputs/portfolio` in that repository. Do not copy `node_modules`, `dist` or `.astro`.
3. Commit the reviewed files and push to `main` when you decide to publish. If the remote contains work, merge normally; do not force-push or overwrite it blindly.
4. In repository **Settings → Pages → Build and deployment**, choose **GitHub Actions** as the source. Ensure Actions are enabled and repository/organisation policy permits the workflow's Pages and OIDC permissions. No personal access token or deployment secret is required by this workflow.
5. In **Actions**, inspect “Validate and deploy to GitHub Pages”. If the first run happened before Pages was enabled, rerun it or use **Run workflow**.
6. When deployment succeeds, visit the public URL and check navigation, assets and downloads.

The workflow uses official `actions/checkout@v7`, `withastro/action@v6` and `actions/deploy-pages@v5`. The Astro action installs from the npm lockfile and runs `npm run validate` before uploading the static artifact. Pull requests validate/build but do not deploy; only `main` can deploy. See the [official Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/).

## Domain and SEO

Update `site` in `astro.config.mjs` for a new origin. Canonical URLs, Open Graph URLs, sitemap and robots sitemap links derive from this setting. Set unique page titles/descriptions via `MainLayout`; project pages use their content metadata. The 404 page is `noindex` and excluded from the sitemap.

For a custom domain, configure DNS and GitHub Pages domain settings, add `public/CNAME` containing the domain, update `site`, keep `base: '/'`, and validate before pushing. Consult [GitHub's custom-domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

This project intentionally uses root-relative links for a user repository/custom domain. Moving it to a subpath repository requires updating `base` **and** internal navigation/public asset paths; changing `base` alone is not sufficient. Update the origin assertion in `scripts/verify-build.mjs` when changing the public domain.

Open Graph title, description, URL and author metadata are included. No fabricated project screenshot is used as a social image. You may add a genuine social image and `og:image` to the main layout later.

## Accessibility and maintenance

The site includes semantic landmarks, active navigation indicators, keyboard-visible focus, a working skip link, responsive layouts and reduced-motion CSS. Dark mode is the default; the small theme switch saves the chosen theme locally. If storage is unavailable, the switch still works for the current page. Navigation and content work without JavaScript; filters and the theme switch are progressively enhanced.

`test:site` verifies generated HTML, page/asset links, fragment targets, unique IDs, image alt attributes, metadata, project routes, robots.txt and sitemap output. It does not replace a screen-reader review, cross-browser testing, real-device testing or a production performance audit. See `docs/verification.md` for checks actually performed on this version.

Commit the lockfile. Review dependency updates deliberately and rerun validation. Avoid adding large browser dependencies for simple interactions. Keep confidential employer code, screenshots, architectures and operational data out of both the content and Git history.
