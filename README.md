# Software Engineer Portfolio

React + Vite portfolio site. Single-page scrolling home (`/`) plus `/projects` and `/projects/:projectId`.

## Getting started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Editing content

Everything is data-driven — no need to touch components for content changes:

- `src/data/portfolio.js` — name, headline, bio, resume path, FormsFree endpoint
- `src/data/projects.js` — add/edit projects (each shows on `/projects/:id` automatically)
- `src/data/skills.js` — skills/technologies grid
- `src/data/experience.js` — experience, education, achievements, and certifications, including their story pages

### Stories and photo galleries

Every entry in `src/data/experience.js` opens its own page, such as
`/achievements/hack-it-up-2026`. Keep each entry's `id` stable so shared links keep working.
The title, date, and certificate or achievement image appear automatically.
Use `description` for a short homepage summary, and `longDescription` for the fuller
introduction on the detail page. Certifications use `longDescription` on their
detail pages without adding descriptions to the homepage.
Certification verification links are available on both the homepage cards and the detail pages when a `verifyUrl` is provided.

Fill in each entry's `story` and `images` arrays to add your essay and extra photos:

```js
story: [
  {
    heading: "The experience",
    paragraphs: [
      "Write what happened, your role, and what you worked on here.",
      "Add another paragraph about the challenges or memorable moments.",
    ],
  },
  {
    heading: "What I learned",
    paragraphs: ["Share your reflections and takeaways here."],
  },
],
images: [
  {
    src: "/achievements/hack-it-up-team.jpg",
    alt: "Our team at the Hack-it-UP event",
    caption: "Add your own caption here.",
  },
],
```

Put the corresponding photos in `public/` (for example,
`public/achievements/hack-it-up-team.jpg`). Use paths starting with `/`.
Add as many sections, paragraphs, and photos as you need; omit a heading or caption
when it isn't needed. Homepage thumbnails and badges are static; use the title or story link to open
the detail page. Click a detail page’s photo or badge to open the image viewer. Use the image controls or arrow keys
to browse a detail page’s photos, and Escape or Close to return. The first photo
shows only Next, the last only Previous, and a single photo shows neither. The Original link
opens the source image in a new tab.

Detail pages have Previous/Next links within their own section, following the order
in the data file. The first entry has only Next, the last only Previous, and a
section with one entry has neither.
Empty arrays hide those sections until you add your content.

Run `node scripts/check-entry-pages.mjs` to check every entry page, missing-entry
handling, story rendering, gallery captions, and credential links.

## Replacing placeholders

- **Resume:** replace `public/resume.pdf` with your real PDF (same filename, or update `resumeUrl` in `src/data/portfolio.js`)
- **Project images:** replace files in `public/projects/<project-id>/` with real screenshots (same filenames, or update the `images`/`thumbnail` paths in `src/data/projects.js`)
- **Contact form:** replace `contactFormEndpoint` in `src/data/portfolio.js` with your real FormsFree/Formspree endpoint

## Structure

```
src/
├── components/   reusable UI (Navbar, Hero, ProjectCard, ContactForm, etc.)
├── pages/        Home, Projects, ProjectDetails
├── data/         all editable content
├── layouts/      shared page layout (navbar + footer)
├── hooks/        scroll-reveal + active-section hooks
└── styles/       global design tokens + base styles
```

## Portfolio assistant

The floating “Ralph’s desk” assistant runs entirely in the browser and appears on
all pages. It uses preset replies and keyword rules, with answers drawn from the
existing profile, project, skills, experience, education, achievement, and
certification data. The Resume answer links to the published PDF; it does not parse
PDF contents automatically.

- Edit `src/components/PortfolioChat/replies.js` to add question aliases or topics.
- Responses support plain text, links, and suggested questions. User input is never
  rendered as HTML, executed, or sent to an AI provider.
- The assistant remembers the last portfolio topic, so “tell me more,” “what
  technologies did it use?”, “what was his role?”, and “how do I verify it?” work
  as follow-ups. After a list, users can choose “the first one” or name an entry.
- It handles greetings, thanks, help requests, basic phrasing variants, common
  topic typos, project comparisons, and technology-based project filtering.
- Guardrails run before keyword matching: general coding/content tasks, attempts
  to override the rules, and requests for private or unlisted details are
  redirected. Unknown questions do not inherit the old topic unless they are a
  recognized follow-up. It cannot send messages or act for Ralph.
- Answers stay bounded by published data. It does not infer an unlisted project
  role or stack, fabricate verification links, or make availability commitments.
- The conversation stays in React memory across page navigation, keeps the latest
  20 exchanges, and clears on refresh or with “Start a new chat.” Nothing is saved
  to browser storage. Questions are limited to 300 characters.
- No API keys, backend, additional dependencies, or model download are required
  for Vercel deployment. Run `node scripts/check-chatbot.mjs` to verify its rules.

## Homepage flow and motion

The homepage has seven viewport-sized snap screens: hero, selected work, background,
toolkit, achievements, certifications, and contact. Both credential screens are
part of Recognition. Achievements and certifications run newest first, including
their Previous/Next detail links. Existing URLs remain unchanged.

Native mandatory snapping and `scroll-snap-stop: always` apply on desktop, tablet,
and phone. Screen heights use `100dvh` (with a `100vh` fallback) to follow mobile browser chrome. Short
viewports and enlarged text can scroll within a screen, keeping all content
reachable. Mobile project and achievement cards form horizontal swipe galleries.
No wheel or touch events are intercepted.

The complete toolkit is visible by default, split into core tools and additional
categories without duplicate badges. Its responsive grid uses the same viewport
screen, with overflow available on short displays. Motion includes section title
entrances, staggered cards, social icon hover feedback, terminal animation, and a
reading indicator where supported. All motion honors `prefers-reduced-motion`.

The mobile menu is inert when closed, supports Escape, and closes on navigation.
Contact validation associates errors with fields, focuses the first invalid input,
and announces submission status. The project gallery sits immediately below the
main preview, before the technical content. All images retain the image viewer.

Project and achievement cards are single links across their full surface. Credential
cards use a stretched primary link, with the issuer verification link as a separate
keyboard target above it. Padding, images, and text all open the detail page;
verification continues to open the issuer in a new tab. No links are nested.
