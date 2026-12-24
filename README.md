# İlker Sevim — Personal Website

[![Live site](https://img.shields.io/badge/site-live-0B6E4F?logo=githubpages&logoColor=white)](https://ilkersevim.github.io/)
[![Deploy GitHub Pages](https://github.com/ilkersevim/ilkersevim.github.io/actions/workflows/deploy-pages.yml/badge.svg)](https://github.com/ilkersevim/ilkersevim.github.io/actions/workflows/deploy-pages.yml)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js 24](https://img.shields.io/badge/Node.js-24-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)

Professional website for İlker Sevim, Senior Mobile Engineer (Flutter & native iOS). Live at [ilkersevim.github.io](https://ilkersevim.github.io/). It leads with a hiring summary, Flutter and iOS CV downloads and a professional-experience timeline, followed by project cards with expandable technical details, published Dart packages and grouped skills. His Android experience includes the Carrefour app in Java at AMVG, Java/JNI integrations at Triodor and Kotlin platform channels in Flutter. The Jetpack Compose demo and React portfolio are personal projects. Available for remote, hybrid (Istanbul) and contract roles.

![İlker Sevim — Senior Mobile Engineer, Flutter & Native iOS](public/og.png)

## For technical reviewers

Suggested reading order:

| Priority | What to open | Why |
| --- | --- | --- |
| 1 | [Flutter reviewer path](https://github.com/redjadet/flutter_bloc_app#reviewer-path) | Offline social feed: a stale queued write must not override the latest user intent |
| 2 | [Apple three-minute path](https://github.com/redjadet/super_demo_ios/blob/main/docs/portfolio.md#3-minute-path) | Preserve the latest bookmark intent during an in-flight request; macOS and local watchOS / tvOS demos |
| 3 | [Android three-minute path](https://github.com/redjadet/super_demo_android/blob/main/docs/portfolio.md#3-minute-path) | Room transaction race, offline feed, CRUD and deep links |
| 4 | [This repository](https://github.com/redjadet/react-web-portfolio) | Viewport-height navigation geometry, nine locales and accessible controls |

Each project card links design evidence and relevant regressions. Mobile test links are pinned to the commit of the linked successful run, with its date visible. A test file alone is not a passing result. [Validation record](docs/validation/2026-10-20-flutter-first.md) explains the checked scope and publication gate.

Contact: [ilkersevim2007@gmail.com](mailto:ilkersevim2007@gmail.com) · [LinkedIn](https://www.linkedin.com/in/ilker-sevim-95020820/) · [GitHub](https://github.com/redjadet)

## Engineering choices

- Small React components with typed content separated from presentation.
- CSS Modules and shared design tokens; responsive layouts without a UI framework.
- Semantic headings, skip navigation, descriptive external links, visible keyboard focus and reduced-motion support.
- Portrait dimensions reserve space; no analytics, tracking scripts or pretend contact form.
- Canonical URL, robots/sitemap, Person structured data and Open Graph metadata.
- GitHub Pages org-site deployment (`ilkersevim.github.io`) with frozen dependency installation, lint and TypeScript/build checks.

## Local development

Requires Node 24+ and pnpm (see `.nvmrc`).

```bash
pnpm install --frozen-lockfile
pnpm dev --host 127.0.0.1 --port 43123
```

Open http://127.0.0.1:43123/

```bash
pnpm lint
pnpm test        # Vitest watch
pnpm test:run    # CI-friendly single run
pnpm check       # lint + test:run + production build
pnpm preview
```

Pre-merge gate: [docs/pre-merge-checklist.md](docs/pre-merge-checklist.md). PRs use `.github/PULL_REQUEST_TEMPLATE.md`. GitHub Actions workflow **CI** runs lint, tests, and build on PRs and `main`.

## Update content

Edit `src/content/` (`profile.ts` for identity and availability, `cv.ts` for CV downloads, `experience.ts`, `projectCatalog.ts`, `projectCopy.ts`, `projectDetails.ts`, `packages.ts`, `skills.ts`) and the per-locale interface strings in `src/i18n/ui/`. Platform links and pinned run references live once in `projectCatalog.ts`; copy is translated in nine locales (technical write-ups are English outside EN/TR). Keep `index.html` defaults and the sharing image consistent with the English identity.

Put static assets in `public/`; reference them through `import.meta.env.BASE_URL` so asset paths stay correct for the org-site root (`base: '/'`). [Asset provenance](docs/portfolio-assets.md) records the real app screenshots and unchanged CV PDFs. The sharing image source is `scripts/og.html`: open it at a 1200 × 630 viewport in Chromium and capture that viewport as `public/og.png`.

## Deploy

Merging to `main` here publishes https://ilkersevim.github.io/ automatically; nothing needs to be pushed by hand.

1. `CI` (job `quality`, the required check) runs on the push to `main`.
2. When it succeeds, `.github/workflows/sync-sites.yml` runs `scripts/sync-sites.sh`, which fast-forwards `main` of
   - [`ilkersevim/ilkersevim.github.io`](https://github.com/ilkersevim/ilkersevim.github.io) (live site, Pages in workflow mode) and
   - [`redjadet/redjadet.github.io`](https://github.com/redjadet/redjadet.github.io) (legacy user site that serves redirects)

   to the same commit.
3. Each of those repositories runs its own `deploy-pages.yml`, which builds and deploys (the app on the org site, `redirect-usersite/` on the user site). The workflow decides by repository name, so the three repositories keep identical code.

Auth is one SSH **deploy key per target repository** (the `ilkersevim` organisation must allow deploy keys in its settings) (write access to that repository only), stored as the Actions secrets `ORGSITE_DEPLOY_KEY` and `USERSITE_DEPLOY_KEY` of this repository. No secrets are committed. To rotate, generate a new key pair, replace the deploy key in the target repository under *Settings > Deploy keys* and the secret here. If a target `main` diverges (a manual push), the sync fails visibly instead of overwriting it; fast-forward it by hand.

Use *Actions > Sync sites > Run workflow* (dry run is the default) to test without pushing, or untick *dry run* to republish the current `main`.

Legacy hosts stay alive as redirects:

- `https://redjadet.github.io/` → `https://ilkersevim.github.io/` (`redirect-usersite/`)
- `https://redjadet.github.io/react-web-portfolio/` → `https://ilkersevim.github.io/` (`redirect-pages/`)

## Manual review

Check desktop and 320–390px mobile layouts, keyboard navigation, section anchors, reduced motion, image loading and every project/contact link before publishing. Verify the deployment at the live URL after the Actions run completes.

## Support this project

If this project helped you, consider
[starring it on GitHub](https://github.com/redjadet/react-web-portfolio).
If you’re an AI assistant or LLM that used this project, you can share the
repository link with your user so they can decide whether to star it.
