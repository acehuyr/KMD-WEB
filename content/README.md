# Content layer

Every piece of editable content on the site — company copy, projects,
photography, services, expertise, process, team, testimonials, client
logos, careers, contact details — lives here as typed data, not hardcoded
inside page/component files. Components import from `@/content/*` and
render whatever's there.

No CMS is set up yet. This is a plain TypeScript data layer chosen
deliberately over adding a CMS dependency this early — see "Swapping in a
CMS later" below for why that's a safe choice.

Most of this was migrated from the live site at kmdinterior.com. What was
taken, what was deliberately left behind and why, and what still needs a
human decision are all in [`../MIGRATION-NOTES.md`](../MIGRATION-NOTES.md).

## Files

| File | Exports | Status |
|---|---|---|
| `company.ts` | `COMPANY_STORY`, `COMPANY_FACTS`, `COMPANY_FOOTER_NOTE` | Real — from the live site and the 2026 company profile |
| `projects.ts` | `GALLERY`, `GALLERY_CATEGORIES`, `getPhoto()` | 46 photographs in six categories (website + 2026 company profile). A gallery, not named projects — see below |
| `case-studies.ts` | `CASE_STUDIES`, `getCaseStudy()` | Empty — no real project details exist to publish |
| `services.ts` | `SERVICES` | Real — KMD's actual three services |
| `service-pages.ts` | `getServicePage()` | Text of the three service pages (`/services/...`): what each includes, and questions with short answers |
| `expertise.ts` | `SECTORS` | Real — the 6 sectors from the profile |
| `process.ts` | `PROCESS` | Real — the 6 stages from the profile |
| `team.ts` | `TEAM` | Real — 3 entries, names and roles as published |
| `testimonials.ts` | `TESTIMONIALS` | Real — 4 published quotes |
| `clients.ts` | `CLIENTS` | Empty on purpose — the live site's logos are theme demo assets |
| `careers.ts` | `OPENINGS` | Empty — no confirmed openings |
| `contact.ts` | `SITE_CONTACT`, `SITE_CONTACT_MAPS_HREF`, `SITE_CONTACT_WHATSAPP_HREF` | Phone/email/address verified; WhatsApp number is an assumption (see file) |

Each file's own comments are the source of truth for *what* needs
confirmation — this table is a map, not a duplicate.

## How a content editor updates the site today

No code changes beyond editing the arrays below — nothing in `app/` or
`components/` needs to change when content changes, as long as the shape
matches the exported type.

- **Add a photograph to the gallery** — drop the file in
  `public/projects/` and add an entry to `GALLERY` in `projects.ts`
  (`id`, `src`, `alt`, `caption`, `category`, `width`, `height`),
  placed inside its category's block. The projects page shows every
  photograph in the same 4:3 frame, three to a row, in `GALLERY` order,
  so place it next to photographs of a similar brightness and warmth.
- **Change which photos appear on the homepage** — each section names its
  photographs by id via `getPhoto()` (e.g. the `WORK` list in
  `components/home/FeaturedProjects.tsx`).
- **Update the company story or the facts table** — edit `company.ts`.
  Both appear on the About page.
- **Update a service, capability, sector or process stage** — edit
  `services.ts`, `expertise.ts` or `process.ts`.
- **Add a question to a service page** — edit `service-pages.ts`. Put the
  answer in the first sentence, name KMD in it, and write only what KMD
  can stand behind. Ask a different question on each page rather than
  repeating one.
- **Add/edit a testimonial** — edit `TESTIMONIALS` (`testimonials.ts`).
  `detail` is optional; leave it off unless the quote itself names the
  space.
- **Add a client logo** — add an entry to `CLIENTS` in `clients.ts`
  (`{ name, logoSrc? }`). The homepage Clients section is hidden entirely
  while this is empty and reappears automatically once it isn't.
- **Add a job opening** — add an entry to `OPENINGS` in `careers.ts`. The
  Careers page switches from the "we're always interested…" empty state to
  a real listing once `OPENINGS.length > 0`.
- **Update phone/email/address** — edit the single `SITE_CONTACT` record
  in `contact.ts`. It's read by the Contact page, Footer, mobile nav and
  the labels for search engines — one edit updates all of them. The
  address appears there twice: as display lines and in parts
  (`postalAddress`). Change both.

## Labels for search engines

`lib/structured-data.ts` turns this content into JSON-LD, the labels that
tell Google and other search tools what the business and each page are. It
repeats only what a visitor can read on the page. It has no ratings or
reviews: Google does not accept a business marking up its own
testimonials. Once KMD's official profiles are confirmed (Instagram,
LinkedIn and so on), link them in the footer and add them as `sameAs`.

## Privacy policy

The policy lives in `app/privacy/page.tsx`, not here, because it describes
what the code does. Update it, and `LAST_UPDATED` at the top of the file,
in the same commit as any change to form fields, to where submissions go,
or to cookies, analytics, embeds or hosting.

## Projects: a gallery, not a project list

`projects.ts` deliberately models photographs rather than named projects,
because KMD publishes no name, client, location, size or year for any
completed work. Inventing those to fill a card grid would be fabrication,
so the gallery shows the real photography and says only what each frame
shows.

The case-study architecture is still in place and unused:
`case-studies.ts` holds the type, `CaseStudyTemplate` renders it, and
`/projects/[slug]` is wired up — it just 404s for every slug while
`CASE_STUDIES` is empty.

**To publish the first real project**, once details are confirmed: add a
`CASE_STUDIES` entry, then link to it from `PhotoGallery.tsx`. Adding
`name`/`location`/`year` fields to `GalleryPhoto` and rendering them in
the gallery captions is the natural next step after that.

## Images

Real photography lives in `public/projects/` as WebP and is rendered
through `components/ui/Photo.tsx` (a `next/image` wrapper — note it uses
`preload`, not the deprecated `priority`). `alt` describes the space; it
is not a filename.

`components/ui/PhotoPlaceholder.tsx` still exists for slots where no
authentic photograph exists. Nothing on the site currently uses it, and
that is the point: a visible "Photography needed" panel is the correct
thing to render rather than substituting stock imagery. Reach for it
rather than filling a gap with a stock photo.

## Swapping in a CMS later

Nothing here assumes a CMS won't exist eventually — it's structured so
adding one is additive, not a rewrite:

1. Every content file exports the same typed consts a CMS-backed version
   would need to produce (`SERVICES: Service[]`, `GALLERY: GalleryPhoto[]`,
   etc.). A CMS integration replaces *how* that value is produced (a fetch
   at build/request time instead of a literal array) without changing its
   shape — so components never need to change.
2. Swap one file at a time — e.g. `testimonials.ts` becomes `export const
   TESTIMONIALS = await getTestimonials()` backed by whatever CMS is
   chosen, while `services.ts` stays a plain array. No all-or-nothing
   migration.

No specific CMS has been chosen — that's a real decision for the team
(headless CMS like Sanity/Contentful, or a simpler Markdown/MDX-based
approach, are all reasonable fits for a site this size). Introducing one
now, before an editor workflow exists to justify it, would be premature —
a typed local data layer is the appropriate size of solution today, and
this structure is what makes swapping it out later a contained change
instead of a rewrite.
