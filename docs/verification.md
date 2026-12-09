# Verification record

## VTuber expression gallery — 9 December 2026

- Inspected all three public Unreal renders and added them as a cover/gallery, preserving the documented synthetic-input and geometric-puppet limitations.
- Updated the project text from its README, test-avatar guide and validation record. No underlying Unreal tests were rerun.
- `npm run validate` passed: 25 checked files with zero errors/warnings/hints, 14 HTML pages, 8 project details and 306 local references. New images were optimised to WebP during the build.

## Modern Send2UE media update — 9 December 2026

- Reviewed the public GitHub README/release and the owner's newer local 0.1.22 development documentation. The public release remains 0.1.21; the portfolio retains In Development status.
- Inspected and reused three existing Blender UI captures, with accurate dates and explicit limits. Added a project cover and gallery without changing the source plugin checkout.
- `npm run validate` passed: 25 checked files with zero errors, warnings or hints; 14 HTML pages, 8 project details and 298 local references. Astro generated optimised WebP variants of the new images.
- These checks cover the portfolio build; no Blender/Unreal integration or shader tests were rerun.

## First public version — 8 December 2026

- Published at https://sparda15.github.io/ from commit `689e1fc`. GitHub Pages source is GitHub Actions, with HTTPS enforced.
- [Workflow run 48145271061](https://github.com/Sparda15/Sparda15.github.io/actions/runs/48145271061) completed successfully: build and deploy both passed.
- The live home page and `/projects/vtuber-ue57/` rendered correctly. The live MP40 gallery changed images, and the selected local WebP loaded with a 1200-pixel natural width. No browser errors were captured during these public-page checks.

- Added VTuber Lab from its public repository documentation, keeping status In Development.
- Added MP40 and grouped both ArtStation works under Technical Art.
- `npm run validate` passed: 25 checked files, zero errors/warnings/hints, 14 HTML pages, 8 project details and 290 verified local references. Production image optimisation, metadata, sitemap and robots checks passed.
- Browser checked the VTuber detail and its ten documentation sections. MP40 Scene selection worked with keyboard Enter and changed the visible image and caption.
- The Technical Art section was visually inspected at 390 × 844; measured document width did not exceed the viewport. The temporary viewport override was reset. No captured browser errors were reported.
- This validates the portfolio, not the underlying Unreal or Blender projects. Cross-browser and full assistive-technology audits were not performed.

The records below describe earlier local versions, before the publication request.

## Update — 8 December 2026

- `npm run validate` passed: 25 checked files with 0 errors, 0 warnings and 0 hints; 13 generated HTML pages; 7 project details; 260 local references. Gallery control targets, image alt attributes and metadata were checked. The verifier now accepts Astro's valid bare `alt` serialization for decorative thumbnails.
- Production preview returned HTTP 200. ArtStation view selection was tested by click (Exterior) and keyboard Enter (Side); only one figure remained visible and the caption was announced.
- Thermal view selection was tested by click (LWIR) and keyboard Enter (Temperature). The actual saved scene images appeared with captions.
- At a 390 × 844 viewport override, the home and ThermalSimulation pages had no measured horizontal page overflow. The gallery thumbnails were visually checked. The project index and Modern Send2UE detail were also inspected at a 1440 × 1000 override. Overrides were reset afterwards.
- The captured browser error log was empty during these checks. The Unreal editor connection was unavailable; existing lab screenshots were reused. Thermal and Blender integration tests were not run.
- No remote push, hosting activation or deployment occurred. The original November record below is historical and describes the initial five-proposal version.

Initial version verified locally on 30 November 2026 using Node 24.22.3 and Astro 7.4.13.

## Astro / TypeScript

`npm run check` completed with 0 errors, 0 warnings and 0 hints across 22 files.

## Production build

`npm run build` successfully generated 11 HTML pages, including five project detail pages and a 404 page. Static output is in `dist/`; no server adapter or backend is needed.

## Routes and generated metadata

`npm run test:site` checked 200 local references across 11 HTML pages. It validated local page/asset existence, fragment targets, unique IDs, one h1 per page, language, image alt attributes, descriptions, author metadata, canonical links and Open Graph title/description. Sitemap files and robots.txt were also verified.

External URLs were not exhaustively crawled. GitHub is the supplied profile URL; missing LinkedIn, email and CV values do not produce links.

## Browser and responsive checks

The local Astro development server returned HTTP 200. Browser inspection included:

- Mobile viewport override 390 × 844: home, project listing and a detail page; no horizontal page overflow on the measured home/listing views.
- Tablet override 768 × 1024: experience and about; no horizontal overflow on the measured experience view.
- Desktop override 1440 × 1000: home and contact; no horizontal overflow on the measured contact view.
- Dark home and light project detail/about visually inspected.
- Category filter reduced the listing to the DirectX 12 project and announced “1 project”.
- Project detail opened with all ten Markdown sections and a generated table of contents.
- Theme toggle changed the visible theme and its accessible label; selection persisted across page navigation.
- Keyboard activation of “Skip to content” moved focus to `main`.
- Contact page showed the supplied GitHub link and unavailable text for missing fields.
- Browser error log query returned no captured errors during the inspected session.

Viewport overrides were reset after inspection. These are representative checks, not exhaustive real-device or cross-browser coverage. No Lighthouse score, full WCAG certification, screen-reader audit or network performance benchmark is claimed. Reduced-motion handling is implemented in CSS; OS reduced-motion emulation was not exercised.

## Deployment configuration

Workflow and `site`/`base` configuration were reviewed against the official Astro GitHub Pages guide. The workflow runs validation before publishing and restricts deployment to `main`; pull requests do not deploy.

The GitHub workflow has **not** been executed remotely. No push, repository setting change, hosting activation or publication was performed. Live deployment remains to be verified after the owner enables Pages and pushes the reviewed project.

## Content integrity

All five supplied projects remain Planned. No project screenshots, repositories, implemented architectures, metrics, employment dates or credentials were invented. The home diagram is decorative geometry, not an implementation diagram. CV, LinkedIn and email await real values from the owner.
