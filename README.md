# Project Lokal — Subangan Museum

An educational, multi-page website concept about Subangan Museum in Mati City, Davao Oriental. Built with plain HTML, CSS and JavaScript; the extra Learning Corner page uses Bootstrap as the Activity 11 framework trial.

> **Important:** This is an independent student project, not the museum's official website. Confirm opening hours, admission, exhibits and contact details with the museum/provincial tourism office before publishing visitor information. The gallery currently uses original illustrative SVG artwork, not documentary museum photographs.

## Project goals
Visitors should be able to:
1. Learn about Subangan Museum and its natural, cultural and historical heritage themes.
2. Browse exhibit highlights and search/filter them by category.
3. Find the museum's location and review visitor-planning information.

## Site map
- `index.html` — Home
- `pages/about.html` — About and background
- `pages/offerings.html` — Exhibit highlights loaded from JSON
- `pages/gallery.html` — Responsive gallery
- `pages/contact.html` — Inquiry form with client-side validation
- `pages/guide.html` — Visitor guide, map and weather
- `pages/learning.html` — Extra page / Bootstrap trial

## Folder structure
```text
lokal-subangan/
├── index.html
├── README.md
├── css/styles.css
├── js/app.js
├── js/data.js
├── data/offerings.json
├── images/
└── pages/
    ├── about.html
    ├── offerings.html
    ├── gallery.html
    ├── credits.html
    ├── contact.html
    ├── guide.html
    └── learning.html
```

## Setup and testing
1. Download/extract the project.
2. Open the folder in VS Code.
3. Run with the Live Server extension (required for `fetch()` to load JSON; do not open pages with `file://`).
4. Test Home, navigation, exhibit search/category filters, weather API, and contact form.
5. Check at 360 px, 768 px and 1280 px.
6. Run every HTML page through the W3C Markup Validator and the stylesheet through the W3C CSS Validator.
7. Run Lighthouse in mobile mode on Home and Exhibits; record real before/after scores in Part 4.

## Activity tracker (18 activities)
- [ ] 1 Repo setup: create `lokal-<group-name>` on GitHub; every member must commit from their own account.
- [ ] 2 Site map and HTML skeleton: validate all pages; check relative navigation.
- [ ] 3 Content, images and inquiry form: confirm alt text, labels and heading order.
- [ ] 4 One stylesheet: record one specificity conflict and explain the winner.
- [ ] 5 Design tokens, type and dark mode: test both light/dark system schemes.
- [ ] 6 Publish on GitHub Pages: test all live image and page paths.
- [ ] 7 Flexbox header, nav and footer: inspect with DevTools Flexbox overlay and record one fix.
- [ ] 8 Flexbox components: check card wrapping and reusable components.
- [ ] 9 CSS Grid layout and gallery: explain why Grid/Flexbox were selected.
- [ ] 10 Mobile-first and responsive images: test 360/768/1280 px; document breakpoints.
- [ ] 11 Framework trial: compare Bootstrap speed, difficulty and added weight; use `pages/learning.html`.
- [ ] 12 Static site and peer review: present the site; file at least three issues on the assigned peer repo and reply to feedback.
- [ ] 13 Site data: inspect `js/data.js`; test `formatPrice`, `getByCategory`, `isOpenNow`.
- [ ] 14 Array methods: test search, sorting, reduce/countByCategory and find; record a real breakpoint bug/fix.
- [ ] 15 DOM: verify adding a JSON object adds a card without editing HTML.
- [ ] 16 Events/form validation: test invalid and valid input; note client-side validation is not server security.
- [ ] 17 JSON and public API: test loading, empty and error states; test broken API URL and empty array.
- [ ] 18 Audit and fix: run validators and Lighthouse; document issues/fixes and export final report PDF.

## Design system
| Token | Light | Dark | Purpose |
|---|---|---|---|
| `--color-primary` | `#155765` | `#8ac6c2` | Brand and links |
| `--color-bg` | `#fbf8f1` | `#101d20` | Page background |
| `--color-surface` | `#fffdf8` | `#18292d` | Cards/panels |
| `--color-accent` | `#d99a58` | `#e8b777` | Accent |
| `--space-m` | `1.5rem` | `1.5rem` | Spacing |
| `--radius` | `1.2rem` | `1.2rem` | Rounded corners |
Font: DM Sans + Playfair Display. Headings and body use fluid `clamp()` sizing in `css/styles.css`.

## Responsive breakpoints
| Breakpoint | Change | Reason |
|---|---|---|
| 760 px | Navigation becomes a menu; split layouts stack; cards become 2 columns | Content no longer fits comfortably side by side |
| 480 px | Cards become 1 column; search controls stack | Readability and touch target spacing |

## JavaScript and API
- Exhibit cards load from `data/offerings.json` with `fetch()` and `async/await`.
- Search and category filters work together.
- `js/data.js` includes `formatPrice`, `getByCategory`, `isOpenNow`, `search`, `countByCategory`, and `findByName`.
- Open-Meteo current weather is requested for Mati City coordinates (6.9442, 126.2483); it requires an internet connection.
- Contact form validation is client-side only. It does not submit to a server.

## Content verification and references
- Philippine Information Agency, “Museums in Davao Region reopen” (13 Jan 2026): reports Subangan Museum reopened to the public on 12 Jan 2026 after renovation and describes its heritage focus.
- Inquirer, “Davao Oriental’s Subangan Museum to open after Oct. 10 twin quakes” (11 Jan 2026): reports reopening and location in Mati City.
- Public map/listing references identify the museum at the Provincial Tourism Complex, Mati City, Davao Oriental.
- Open-Meteo API: https://open-meteo.com/
- Bootstrap 5.3: https://getbootstrap.com/
- Google Fonts: https://fonts.google.com/

## Team / publishing details to complete
- Group name: [ADD]
- Members and roles: [ADD]
- GitHub repository: [ADD]
- GitHub Pages URL: [ADD]
- Course section: [ADD]
- Instructor: Kaarlo Sasiang
- Peer-review group/repository: [ADD]
- Framework-trial pull request: [ADD]
- Lighthouse and validator results: [RUN AND ADD REAL RESULTS]
- Each member's commits: [ADD LINKS]
- Each member's reflection: [WRITE 3–5 SENTENCES]

## AI-use disclosure
AI assistance was used to draft starter code, organize the page structure, suggest design tokens, and prepare content for review. The group must read, test, adapt and understand all code before committing it, and disclose the actual AI tools and uses in the final report.
