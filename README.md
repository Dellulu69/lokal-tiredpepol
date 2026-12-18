# Project Lokal — Subangan Museum

An educational, multi-page website concept about Subangan Museum in Mati City, Davao Oriental. The website was developed using HTML, CSS, and JavaScript. The additional Learning Corner page uses Bootstrap as the framework trial for Activity 11.

> **Important:** This is an independent student project and is not the official website of Subangan Museum. Visitors should confirm opening hours, admission fees, exhibits, and contact details with the museum or provincial tourism office before planning a visit. The gallery currently uses original illustrative SVG artwork rather than documentary museum photographs.

---

## 1. Project Goals

The website aims to help visitors:

1. Learn about Subangan Museum and its natural, cultural, and historical heritage themes.
2. Browse exhibit highlights and search or filter them by category.
3. Find the museum's location and review visitor-planning information.

## 2. Site Map

The website contains the following pages:

| File | Description |
|---|---|
| `index.html` | Home page |
| `pages/about.html` | Museum background and information |
| `pages/offerings.html` | Exhibit highlights loaded from JSON |
| `pages/gallery.html` | Responsive image gallery |
| `pages/contact.html` | Inquiry form with client-side validation |
| `pages/guide.html` | Visitor guide, map, and weather |
| `pages/learning.html` | Learning Corner and Bootstrap framework trial |
| `pages/credits.html` | References and credits |

## 3. Folder Structure

```text
lokal-tiredpepol/
├── index.html
├── README.md
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   └── data.js
├── data/
│   └── offerings.json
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

## 4. Setup and Testing

To run the project locally:

1. Download or clone the project repository.
2. Open the project folder using Visual Studio Code.
3. Run the website using the Live Server extension.
4. Do not open the pages directly using `file://`, because the `fetch()` function requires a local server to load the JSON data.
5. Test the Home page, navigation links, exhibit search and category filters, weather API, and contact form.
6. Check the website at viewport widths of 360 px, 768 px, and 1280 px.
7. Validate the HTML pages using the W3C Markup Validation Service.
8. Validate the CSS stylesheet using the W3C CSS Validation Service.
9. Run Google PageSpeed Insights on the Home and Offerings pages using Mobile mode.

## 5. Activity Tracker

The following list summarizes the 18 activities required for Project Lokal. Activities should only be marked complete when their requirements have actually been performed and verified.

- [ ] **Activity 1 – Repository Setup:** Create the GitHub repository using the required naming convention and establish the project structure.
- [ ] **Activity 2 – Site Map and HTML Skeleton:** Create the website pages, establish navigation, and validate the HTML.
- [ ] **Activity 3 – Content, Images, and Inquiry Form:** Add content, images, alternative text, form labels, and proper heading structure.
- [ ] **Activity 4 – Shared Stylesheet:** Use one shared CSS stylesheet and document a specificity conflict.
- [ ] **Activity 5 – Design Tokens and Dark Mode:** Create design tokens, typography rules, and dark mode functionality.
- [ ] **Activity 6 – GitHub Pages Deployment:** Publish the website and check its live pages and image paths.
- [ ] **Activity 7 – Flexbox Header, Navigation, and Footer:** Use Flexbox for layout and document a layout improvement.
- [ ] **Activity 8 – Flexbox Components:** Implement responsive card layouts and reusable components.
- [ ] **Activity 9 – CSS Grid Layout and Gallery:** Use CSS Grid where appropriate and explain the choice between Grid and Flexbox.
- [ ] **Activity 10 – Mobile-First Design:** Test responsive layouts at 360 px, 768 px, and 1280 px.
- [ ] **Activity 11 – CSS Framework Trial:** Test Bootstrap on the Learning Corner page and compare its advantages and limitations.
- [ ] **Activity 12 – Static Site and Peer Review:** Present the website, complete the assigned peer-review activity, and respond to feedback.
- [ ] **Activity 13 – Site Data:** Test the functions in `js/data.js`, including `formatPrice`, `getByCategory`, and `isOpenNow`.
- [ ] **Activity 14 – Array Methods:** Test searching, sorting, counting categories, reducing, and finding items.
- [ ] **Activity 15 – DOM Manipulation:** Generate exhibit cards from data without manually adding each card to the HTML.
- [ ] **Activity 16 – Events and Form Validation:** Test invalid and valid inputs, event handling, and client-side validation.
- [ ] **Activity 17 – JSON and Public API:** Load exhibit data using JSON and test loading, empty, and error states.
- [ ] **Activity 18 – Final Audit:** Run HTML/CSS validators and Lighthouse, document results and fixes, and export the final report as PDF.

## 6. Design System

The website uses a museum-inspired design with natural colors, readable typography, and consistent spacing.

### Color Tokens

| Token | Light Mode | Dark Mode | Purpose |
|---|---|---|---|
| `--color-primary` | `#155765` | `#8ac6c2` | Brand color and links |
| `--color-bg` | `#fbf8f1` | `#101d20` | Main background |
| `--color-surface` | `#fffdf8` | `#18292d` | Cards and panels |
| `--color-accent` | `#d99a58` | `#e8b777` | Accent elements |
| `--space-m` | `1.5rem` | `1.5rem` | Medium spacing |
| `--radius` | `1.2rem` | `1.2rem` | Rounded corners |

### Typography

- **DM Sans:** Used for general body text and interface elements.
- **Playfair Display:** Used for headings and visual emphasis.
- Fluid typography uses CSS `clamp()` to adjust text sizes across screen widths.

## 7. Layout and Responsiveness

The website uses responsive layouts to support desktop, tablet, and mobile devices.

### Breakpoints

| Breakpoint | Layout Changes | Purpose |
|---|---|---|
| 760 px | Navigation changes to a menu, split layouts stack, and cards display in two columns. | Improve usability on smaller screens. |
| 480 px | Cards display in one column and search controls stack vertically. | Improve readability and touch accessibility. |

The website was checked at 360 px, 768 px, and 1280 px viewport widths.

## 8. CSS Framework Trial

Bootstrap 5.3 was used on the additional Learning Corner page as the framework trial for Activity 11.

- **Framework:** Bootstrap 5.3
- **Trial page:** `pages/learning.html`
- **Purpose:** Explore how a CSS framework can simplify page layout and interface components.

The framework trial should be evaluated by comparing development speed, ease of styling, customization, and additional file weight.

## 9. JavaScript Features

JavaScript is used to provide interactive functionality throughout the website.

### Exhibit Data

- Exhibit information is stored in `data/offerings.json`.
- The website loads the JSON data using `fetch()` and `async/await`.
- Exhibit cards are generated dynamically.
- Search and category filters work together.

### Data Functions

The `js/data.js` file includes the following functions:

- `formatPrice`
- `getByCategory`
- `isOpenNow`
- `search`
- `countByCategory`
- `findByName`

### Contact Form

The contact form uses client-side JavaScript validation to check submitted information and display feedback.

The form does not submit information to a backend server. Client-side validation improves usability but does not replace server-side security validation.

### Dark Mode

The website includes a dark mode toggle that changes the appearance of the interface.

### Weather API

The Visitor Guide uses the Open-Meteo API to retrieve current weather information for Mati City.

- **API provider:** Open-Meteo
- **Coordinates:** 6.9442, 126.2483
- **Requirement:** Internet connection

## 10. Standards and Audit Results

### Lighthouse Mobile Results

The following results were recorded using Google PageSpeed Insights in Mobile mode.

| Category | Home | Offerings |
|---|---:|---:|
| Performance | 99 | 79 |
| Accessibility | 90 | 98 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

The Home page achieved a Performance score of 99, while the Offerings page received 79. Both pages scored 100 in Best Practices and SEO.

*Before-and-after scores were not recorded.*

### HTML and CSS Validation

- **HTML:** The website pages were checked using the W3C Markup Validation Service.
- **CSS:** The main stylesheet was checked using the W3C CSS Validation Service.
- **Reported result:** No validation errors were found in the checks performed.

### Testing Notes

The website was also tested for:

- Navigation link functionality.
- Exhibit search and category filtering.
- Contact form validation.
- Dark mode functionality.
- Responsive layouts.
- Weather information display.

## 11. Git Workflow and Peer Review

### Repository

GitHub repository:

https://github.com/dellulu69/lokal-tiredpepol

Live website:

https://dellulu69.github.io/lokal-tiredpepol/

### Git Commit

**Raymondell L. Morales**

Initial project upload:

https://github.com/Dellulu69/lokal-tiredpepol/commit/eb2a846614de1d6b3c74df52923257aa5221864c

**Ken Dexter Lingo**

No commits were recorded under this member's account.

### Peer Feedback

Classmates were invited to explore the website and provide feedback. The feedback was generally positive, although some reviewers suggested that the website's design could be improved because it appeared somewhat plain.


### Framework-Trial Pull Request

No framework-trial pull request was created. The framework-trial work was committed directly to the main branch.

## 12. Team Contributions

| Member | Contributions |
|---|---|
| Raymondell L. Morales | Website development, interface design, HTML/CSS/JavaScript implementation, feature integration, testing, GitHub deployment, and documentation. |
| Ken Dexter Lingo | Website testing, navigation review, and usability feedback. |

## 13. Individual Reflections

### Raymondell L. Morales

Building the Subangan Museum website helped me improve my knowledge of HTML, CSS, and JavaScript. I learned how to create responsive web pages, organize website files, and implement interactive features such as search, filters, form validation, and dark mode. I also gained experience deploying a website through GitHub Pages and testing it using Lighthouse and W3C validation tools. Although the project was challenging, completing it helped me become more confident in developing websites and solving technical problems.

### Ken Dexter Lingo

Reviewing the Subangan Museum website helped me understand the importance of website usability and navigation. I explored the different pages and checked whether the links and features worked properly. Through this experience, I learned that testing a website is important for identifying possible issues and improving the user experience. I also gained a better appreciation of the work involved in developing and maintaining a website.

## 14. References and Credits

### Information Sources

- Philippine Information Agency, “Museums in Davao Region reopen” (13 January 2026).
- Inquirer, “Davao Oriental’s Subangan Museum to open after Oct. 10 twin quakes” (11 January 2026).
- Public map and listing references identifying Subangan Museum at the Provincial Tourism Complex, Mati City, Davao Oriental.

### Tools and Technologies

- Open-Meteo API: https://open-meteo.com/
- Bootstrap 5.3: https://getbootstrap.com/
- Google Fonts: https://fonts.google.com/
- Google PageSpeed Insights: https://pagespeed.web.dev/
- W3C Markup Validation Service: https://validator.w3.org/
- W3C CSS Validation Service: https://jigsaw.w3.org/css-validator/

### AI Assistance

ChatGPT was used to assist with starter code, page organization, design suggestions, and documentation drafting. The project was reviewed and tested during development.

### Image Credits

The gallery uses original illustrative SVG artwork rather than documentary museum photographs.

