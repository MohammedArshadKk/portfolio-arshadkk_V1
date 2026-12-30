# Portavia reference study

[Live template](https://portavia.framer.website/) · [All pages and measurements](portavia-pages.md) · [Implementation plan](#nextjs-implementation-plan)

The home page gets most of its character from two interactions. A single portrait stays on screen as three sections pass through the viewport. Then four project covers take turns occupying the same space. The phone layout keeps the typography and image hierarchy while dropping both scroll effects. Build the reading order first so the page works when motion is disabled.

## Scope and evidence

On 30 December 2026 the review covered all 18 URLs in the [sitemap](https://portavia.framer.website/sitemap.xml) and the [404 page](https://portavia.framer.website/404). Measurements came from public HTML, styles, published modules and rendered Chrome layouts. Each route was checked at three sizes. Seven representative routes were also checked around the breakpoints and at narrow widths. The live home page was separately opened in VS Code’s integrated browser, which displayed the dark theme.

The measurements describe this publication of the template. The private Framer editor, form delivery, analytics reports, physical devices and field performance were outside the review. No forms were submitted. Some scrolling screenshots timed out. Interaction details below distinguish observed behavior from settings in the public bundle. The documents contain no template assets or application code.

## What powers the reference

| Layer | Evidence from the published site |
| --- | --- |
| Rendering | Framer generator metadata, prerendered content, breakpoint variants, React and Framer runtime modules. Some text appears several times in the HTML for different variants. |
| Content | Collection queries in the published modules, slug-based detail pages and a Framer search index. The same entries appear in multiple lists. |
| Motion | Motion module, serialized entrance settings, springs, scroll targets, sticky containers and CSS transforms. |
| Scrolling | A Lenis instance runs on animation frames. The document acquires Lenis classes during wheel movement. The integration accounts for anchors and independently scrollable areas. |
| Media | Framer image CDN, width-based source sets, responsive sizes, lazy loading, WOFF2 fonts with swap behavior and a Phosphor icon module. |
| Site services | Framer forms, template promotion, platform badge and a request to Framer’s event script. Form recipients and tracking configuration are unknown. |

## Layout and typography

The template changes variants at **810 px** and **1200 px**. A 768 px portrait tablet gets the small layout. Browser width determines the variant. The following sizes are CSS pixels, measured at the indicated widths.

| Property | Desktop · 1440 | Tablet · 900 | Phone · 390 |
| --- | --- | --- | --- |
| Main frame / usable width | 1200 / 1120 | 900 / 820 | 390 / 350 |
| Standard section padding, vertical / horizontal | 120 / 40 | 120 / 40 | 80 / 20 |
| Hero arrangement | Left text, portrait, right text | Upper left text, centered portrait, lower right text | Centered vertical stack |
| Portrait | 340 × 476 | 260 × 364 | 180 × 252 |
| Display type, size / line height | 120 / 132 | 96 / 105.6 | 56 / 61.6 |
| Section heading | 60 / 78 | 48 / 62.4 | 42 / 54.6 |
| Service heading | 32 / 41.6 | 32 / 41.6 | 24 / 31.2 |
| FAQ heading | 26 / 33.8 | 20 / 26 | 20 / 26 |
| Intro copy | 18 / 27 | 16 / 24 | 16 / 24 |
| Testimonial columns | 3 | 2 | 1 |
| Secondary project and article columns | 2 | 2 | 1 |

Display and section headings use uppercase Antonio at 700. The largest type has −0.03em tracking. Smaller headings use Antonio 400. Body copy is Inter 300, with 14/21 for short descriptions and 600 for prominent metadata values. Common gaps are 10 px for related text, 20 px within groups and 40 px between major blocks. Media and cards often share a 20 px radius. Buttons, tags and status indicators are pill-shaped or circular.

### Color, texture and navigation

- Light mode uses a white canvas, #303030 text, #5E67E6 accents, #F5F5F5 cards and #DADADA rules. Dark mode uses #1A1A1B, white, #D0FF71, #333333 and #5C5C5C respectively. The availability dot stays green (#0BDE66). Published CSS includes a system dark preference and the page has a fixed bottom-center 40 × 20 theme switch.
- A fixed viewport layer at 12% opacity references a 500 × 700 GIF for the grain. The texture is especially visible on dark surfaces. Photos carry most of the color elsewhere.
- The centered navigation floats 20 px from the top. The desktop pill measures roughly 508 × 56, with 28 px rounding, a 40 px avatar, translucent background and 5 px backdrop blur. Paired link labels sit in a clipped area for the hover swap. Contact links to [the home form](https://portavia.framer.website/#contact).
- After scrolling, the desktop navigation contracted to about 229 × 56 with an availability indicator. The smaller variants start around 278 × 56 and include a 40 px circular menu control. Opening it exposed the four main destinations and Contact.
- A small colored pointer becomes a larger arrow over a desktop project link. The footer groups email, telephone, four social links, copyright and credit. It stacks on phones. The template purchase, preview and platform badges are demo controls to leave out of the personal site.

## Page structure

### [Home](https://portavia.framer.website/)

1. **Hero.** A name sits above the first half of the role. A short introduction follows the second half. Front and reverse images occupy one rounded portrait frame. A circular badge near its lower-left corner alternates between a greeting and a hand.
2. **Services.** Heading, brief introduction and four numbered disclosure rows. Each has a chevron, dividing rule and four detail lines. Desktop uses a 600 px text column with the portrait moving to the right.
3. **Profile.** A short bio leads to three animated figures, telephone and email, social links and a link to About. The counters start at zero in the source and populate on entry. The numbers occupy three columns, two, then a vertical stack.
4. **Featured work.** Four linked covers, in the same order as the projects index. Centered category, headline and short description overlay the image at larger widths. On phones the description moves below the image. A centered link leads to the full archive.
5. **Social proof.** Four pale quote cards with rating, avatar, name and role are interleaved with two contrasting metric tiles. At desktop the six cells form two rows with 20 px gaps, 40 px inner padding and 48 px avatars.
6. **FAQ.** Six numbered questions with expandable answers. The introduction pins 100 px from the top beside the rows. Desktop reserves 440 px for it and an 80 px gap. Tablet reduces the gap to 40 px. Phone puts the introduction above the list.
7. **Writing.** Two selected article cards show a cover, category, date, title and excerpt. A single archive link follows. The selection differs from a newest-first query.
8. **Contact and footer.** Portrait and greeting on the left, 560 px form column on the right. Tablet and phone place the portrait above the form. Name and email share a row until phone width. Service choice and message then fill the row. All four are required. The sample selector contains two near-identical web design options.

### [About](https://portavia.framer.website/about)

The first four sections share a two-column frame. The left side has the biography and social links, service disclosures, four dated employment rows and five tool rows with 56 px icons. The sticky right window shows successive images from a four-image vertical strip. At desktop the strip shifts by one 476 px image height per stage. On phones a single portrait precedes the biography.

Five numbered process steps follow. Three image cells fill out the desktop grid, with one wider text cell. The tablet layout uses four underlying tracks with spanning cells and two images. Phone reduces it to one column. A contact section and footer finish the page.

### [Projects](https://portavia.framer.website/projects) and [project detail](https://portavia.framer.website/projects/summer-vibes-festival-campaign)

The archive opens with a heading and introduction. The same four sticky covers lead into a divider and four smaller project summaries in a grid. The archive ends with the footer.

Each of the eight case studies starts with category, title, summary and four facts covering year, industry, client and duration. The facts move from four columns to two on phones. A large cover leads into a problem, solution, challenge and summary sequence with wide or paired images. Three studies end with paired images and five with a single wide image. Related work starts with six other projects. On the sampled desktop case, Load More revealed the seventh and removed the button.

### [Writing](https://portavia.framer.website/blogs) and [article detail](https://portavia.framer.website/blogs/5-design-trends-that-will-define-2024)

A full-width pinned story leads the six-post archive. The other five cards follow, with an unpaired last card on desktop. The pinned story predates other posts. Its popularity label alone does not establish how it was selected.

Articles use a large title, standfirst, category and date, then a cover and four or five body headings. Five inline images alternate with copy, including a paired row on desktop. A colored newsletter panel sits above related reading. On the sampled phone article the two recommendations expanded to four and then five. The footer follows. Keep the subscription feature optional until there is a real mailing list.

### [Error page](https://portavia.framer.website/404)

A split error heading frames a portrait with spotlight layers, a return-home link and brief explanation. The site navigation and footer remain accessible. The route returned HTTP 404 and declared noindex.

## Motion and scrolling

The values below are targets in the public home-page configuration. The browser interpolates between them, so a screenshot mid-scroll can differ from the target.

| Stage | Desktop | Tablet | Phone |
| --- | --- | --- | --- |
| Portrait entry | Scale 0 to 1, X rotation −180° to 0°, 1200 px perspective, 1 s spring with zero bounce | Same portrait entry | Same portrait entry |
| Intro settled | Centered, scale 1 | Centered, scale 1 | Centered, scale 1 |
| Services target | Move right 340 px, Y rotation 150°, tilt 10°, scale 0.9 | Move right 200 px, same rotations, scale 0.85 | Portrait scrolls away |
| Profile target | Stay right 340 px, Y rotation 340°, tilt 5°, scale 1 | Stay right 200 px, same rotations, scale 0.9 | Text in normal flow |
| Featured work | Sticky top 80 px, gap 120 px | Same sticky behavior | Static cards, gap 80 px |

The two desktop text groups enter from opposing 150 px horizontal offsets, fading in with a 0.3 s delay and a one-second spring. At a 900 px viewport height the desktop intro, services and profile span 2700 px. The sticky portrait occupies one viewport while that sequence scrolls. The reverse face is rotated 180° inside the card. The published scroll springs specify stiffness 500, damping 60 and mass 1.

Each outgoing featured card scales toward 0.8 as the next approaches. At 1440 px width the first visible cover measured 1120 × 747 when pinned, about 987 × 658 mid-transition and 896 × 597 behind the next card. Changing the transform preserves the layout space below it. The final card exits with its parent.

The Lenis component sets intensity 10, converted to a one-second duration. In a wheel test, a 650 px input approached the destination over multiple frames. That setting affects wheel interpolation. The section choreography separately follows scroll position. A reduced-motion run still showed Lenis movement and portrait rotation, so explicitly disable both in the future accessibility mode.

## Image handling

| Slot | Desktop | Tablet | Phone |
| --- | --- | --- | --- |
| Featured project | 1120 × 747 | 820 × 500 | 350 × 350 |
| Pinned article | 1120 × 500 | 820 × 500 | 350 × 350 |
| Archive thumbnail | 540 × 320 | 390 × 260 | 350 × 200 |
| Detail cover | 1000 × 600 | 820 × 500 | 350 × 350 |
| Typical wide body image | 1000 × 450 | 820 × 350 | 350 × 200 |
| Paired body images | Two 480 × 400 with 40 gap | Stacked 820 × 350 | Stacked 350 × 200 |

The 390 px featured cover happens to be square. Its small-layout height stays 350 px at both 320 and 768 px widths. Treat the focal point as part of the data. A centered cover crop that works for a photograph can cut off a phone mockup or a code screenshot.

Home portrait images use automatic loading. Lower project covers and article thumbnails use lazy loading, often with three source candidates. Their size hints account for gutters and grid gaps. Most use centered cover cropping. Featured covers have a dark vertical gradient from 45% to 80% black-like color (#0C0C0D), with the overlay layer at 60% opacity. White text sits above it. Check contrast against each supplied image.

## Search and accessibility findings

| Observed | Recommendation for the personal site |
| --- | --- |
| [Robots file](https://portavia.framer.website/robots.txt) allows crawling and points to the sitemap. All 18 published URLs have matching canonical links. | Generate both files from published routes. Use the production origin for canonical URLs and keep drafts out. |
| Four main pages share the title Portavia. All fourteen detail titles end with DigiPorto. Project descriptions repeat the general template description. Article descriptions vary. | Use one consistent personal title template, a unique title and description per route, and a summary from each project or article. |
| Open Graph and X tags exist. The same Open Graph image appears across the public pages. No JSON-LD script was found in the inspected pages. | Use page-specific share images, descriptive alternatives and appropriate article metadata. Add Person and BlogPosting structured data only for verified, visible facts. |
| Home has two visible H1 elements. Some titles skip heading levels, duplicated labels support animation and some content images have empty or generic alt text. | Use one H1 with styled spans, logical headings, one accessible link name and appropriate image descriptions. Mark decorative duplicates as hidden from assistive technology. |
| The short VS Code browser pane showed the fixed navigation overlapping the name. Phone and desktop hero layouts rely on viewport height. | Reserve room for fixed controls. Use content-driven minimum height, test landscape, and release sticky behavior when the image or text cannot fit. |

## Next.js implementation plan

This was the initial plan before implementation. See the [project README](../README.md) for the current behavior.

1. **Structure the content.** Keep typed local data for profile, public links, experience, tools, services and FAQs. Store projects with slug, title, category, short outcome, featured order, year, role, stack, links, cover and a sequence of text or gallery blocks. Store articles with slug, title, summary, category, date, cover, pinned order and body. Give each image dimensions, alt text and optional crop position. Select featured entries by ID or rank. Exclude the current slug from related items.
2. **Build the static reading experience.** Share the site shell in `src/app/layout.tsx`. Use the root page, `about/page.tsx`, `projects/page.tsx`, `projects/[slug]/page.tsx`, `blogs/page.tsx`, `blogs/[slug]/page.tsx` and `not-found.tsx` under `src/app`. Generate published slugs with `generateStaticParams`. Render content on the server. Keep the blog, metrics, quotes and contact fields conditional on actual material and permission to publish.
3. **Create reusable layouts.** Start with one semantic document per route. Use CSS custom properties for color, type, gutters and spacing. CSS Grid and Flexbox can handle the responsive changes. Share a portrait frame, section intro, disclosure list, project and article cards, gallery, contact block and footer. Give menu buttons accessible names, support Escape and keyboard focus return, and use native disclosures or buttons with expanded state.
4. **Load media deliberately.** Use `next/font` or licensed local fonts and `next/image` with reserved dimensions. For full-width work, a starting sizes hint is `(min-width: 1200px) 1120px, (min-width: 810px) calc(100vw - 80px), calc(100vw - 40px)`. For archive cards use `(min-width: 1200px) 540px, (min-width: 810px) calc((100vw - 120px) / 2), calc(100vw - 40px)`. Preload only the confirmed above-fold LCP image. Use a small static texture for grain and keep interface screenshots uncropped where readability matters.
5. **Add motion progressively.** Start with CSS sticky and native scrolling. If needed, isolate Motion for React in small client components. Map local scroll progress to transforms with motion values and springs. Keep each sticky wrapper separate from the transformed child. Recalculate targets when fonts load or disclosures resize. Use one observer for counters and preserve final values in the HTML. Avoid React state updates on every frame.
6. **Evaluate wheel smoothing last.** If Lenis improves the desktop feel, use a single instance and animation loop with cleanup. Preserve native touch, focus, anchors, history restoration and nested scrolling. Disable smoothing, transforms, animated counters and custom pointer behavior for reduced motion. For coarse pointers keep the standard cursor and avoid hover-only information.
7. **Prepare for publication.** Set route metadata through the App Router, including `generateMetadata` for detail pages, `sitemap.ts` and `robots.ts`. Use confirmed profile information and project images. Connect a form only after choosing its destination, with server-side validation, spam controls and accessible success and error states.

### Verification before release

- Repeat the [width checks](portavia-pages.md), including 809/810 and 1199/1200. Test a short landscape viewport, long role names, 200% zoom, expanded disclosures and the on-screen keyboard.
- Test actual iOS Safari and Android Chrome, trackpad, keyboard, reduced motion, both themes and slow connections. Check deep links to contact and back navigation from detail pages.
- Record scroll performance and image requests on a production build. Look for repeated layouts, oversized image downloads, heavy repainting from grain or blur, and content hidden while scripts load. Aim for LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile. The review did not measure these scores.
- Verify each published URL, status, canonical, social card and heading outline. Check that the same project data drives the home, index and detail views. Leave out placeholders, sample endorsements and unverified results.
