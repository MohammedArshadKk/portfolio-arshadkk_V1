# Mohammed Arshad KK portfolio

A Next.js App Router portfolio with a scroll-linked two-sided portrait, layered project covers, technical skills, case studies, engineering notes, theme switching and a contact form.

## Run locally

Use Node 22 and npm. On a fresh checkout run `npm ci`, then `npm run dev`. Open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` to check changes. Use `npm start` to preview a production build when the port is free.

## Content and publishing

- [Profile and project data](src/content.ts) reflect the supplied résumé. This includes eight projects, the published Flutter package, skills, education, experience and three notes based on the project descriptions. Work history and education appear on the [About page](src/app/about/page.tsx). Metrics appear on [Home](src/app/page.tsx) and in [the intro](src/components/sections.tsx).
- The résumé links on Home and About open the hosted résumé on Google Drive (configured in `profile.resume` inside [src/content.ts](src/content.ts)). A deployment will make the Drive link, phone number, email address and profile links publicly accessible.
- Arshad supplied the [5:7 portrait](public/images/arshad-portrait.webp). The reverse side uses live text on a background that matches the photo. When the flip is disabled, that text appears above “What I build”. The project and article covers are illustrative. See the [artwork prompts](docs/artwork.md).
- The contact form posts to [the validation endpoint](src/app/api/contact/route.ts) and opens an addressed email draft for the visitor to send. The handler does not persist requests or send mail. The address is also displayed for visitors without a mail app.
- Set `SITE_URL` to the public HTTPS origin before building for publication. Without it, indexing is disabled and the sitemap stays empty. Never deploy with provisional personal details without review.

## Motion

The portrait uses an absolute rail covering the hero, skills introduction and one screen of About Me. Its sticky stage releases at the start of About Me. To check this after changing content, expand a service, scroll to About Me, then scroll another half screen. The portrait should move up by the same distance as the heading.

[Interactive components](src/components/interaction.tsx) use Motion springs over local section progress. Lenis is loaded for a fine pointer with standard motion preferences. Touch stays native. The [stylesheet](src/app/globals.css) handles the 810 and 1200 pixel breakpoints, layout, themes, hover states and reduced motion. The desktop card scale is measured against a separate grid element because a pinned card has no viewport movement.

## Reference

- [Template study](docs/portavia.md)
- [Original template page inventory](docs/portavia-pages.md)

The study predates implementation. The live routes are generated from the local projects and articles, so their number differs from the template. The package lock uses ESLint 9 for plugin compatibility. Recheck the plugins when upgrading ESLint.
