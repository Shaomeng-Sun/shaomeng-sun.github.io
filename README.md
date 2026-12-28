# Shaomeng Sun — Deep Teal Portfolio V13

Complete static GitHub Pages website implementing the approved five-tab design, with shared featured cards and vertically aligned card sections.

## V13 — cross-card section alignment

- Desktop and tablet project cards use ten shared CSS subgrid rows: category, title, optional status, question, description, recommendation, scope, skill tags, preview and project link.
- Service cards share rows for their icon, title, description and each deliverable. The script allocates enough rows for the longest deliverable list in each grid.
- All sections remain content-sized, with no fixed text heights. On phones (up to 540px), the layout stacks naturally and hides empty status placeholders. Browsers without CSS subgrid support retain a readable single-card flex layout without cross-card alignment.
- The Projects and Services tabs remain the single source of truth; Home clones the selected original cards.

When adding a project card, copy an existing project article and retain its ten direct card sections. Use the empty `project-status-placeholder` span for projects without a status. For service cards, preserve the `icon-tile`, heading, description and `deliverables` list; the number of bullet rows adjusts automatically.

## V12 — a single source of truth for featured cards

- The Projects tab owns all four project cards; Home automatically mirrors three selected cards.
- The Services tab owns all six service cards; Home automatically mirrors three selected cards, using the same full-card styling.
- The recommended business decision is shown in a small pale-teal highlight; data scope has its own unboxed area with readable metric values and descriptive labels.
- Project images remain fully visible, without distortion, immediately above View Project. Project status, content and links are retained.
- The existing five tabs, hero, professional experience, education, contact configuration, original assets and case-study pages are retained.

### Change a featured selection

Edit the `data-featured-cards` attribute in the relevant Home section of `index.html`. The identifiers are separated by spaces, in the order you want them displayed.

Projects:
```html
<div class="project-grid" data-featured-from="projects"
     data-featured-cards="ecommerce-growth telco-churn agentic-ai-development"></div>
```

Available identifiers: `ecommerce-growth`, `telco-churn`, `agentic-ai-development`, `steam-pricing`.

Services:
```html
<div class="service-grid service-full featured-services-grid" data-featured-from="services"
     data-featured-cards="data-analytics-bi data-science-modeling ai-workflow-automation"></div>
```

Available identifiers: `data-analytics-bi`, `business-product-strategy`, `data-science-modeling`, `data-analytics-engineering`, `ai-workflow-automation`, `game-design-development`.

To change a card's content, edit its original article in the Projects or Services tab of `index.html`. The matching card appears automatically on Home when the page loads. To add a card, give its article a unique `data-card-id`, then add that identifier to the featured list if you want to highlight it. Use classes rather than HTML IDs for elements inside a reusable card so cloned elements do not create duplicate IDs.

The script uses local DOM cloning, not a network request. JavaScript is required for featured cards and existing tab navigation.

## Preview locally

1. Extract the archive.
2. Open Terminal in the extracted folder containing `index.html`.
3. Run `python3 -m http.server 8000`.
4. Open http://localhost:8000/index.html#home.

The navigation supports Home, Experience, Projects, Services and Contact, including direct hash links and browser history.

## What's new in V10

- Restored the teal underline beneath "clear decisions." and a matching accent on the other four tab headings.
- Restored the decorative teal chart in the homepage hero. It occupies its own grid cell beside the metadata and buttons, below the full-width introduction; it cannot overlay the text.
- On screens up to 850px wide, hide the chart and give the text its entire available width.
- Removed the 75-character maximum width on tab introductions. Adjusted mobile text sizing, form field sizing and touch targets to match the approved phone preview.
- No changes to experience, education, project or service copy, project case-study pages, image files, navigation code, or Web3Forms configuration.

## Previous V9 improvements

- Consistent deep-teal navigation, pale-teal page introductions, typography, section headings, cards, skill tags, buttons and footer on all five tabs.
- Home content and original preview images retained, including the three selected projects, professional highlights, four capabilities, five numbered workflow steps, and three service categories.
- Experience and Education use the same visual hierarchy, with one full-width card per row and quick section links.
- Project cards use three equal-width columns on desktop; screenshots are shown in full, without distortion, immediately above View Project. Cards reflow to two and one column on smaller screens.
- The Services tab presents the existing six offerings in three groups, two cards per group.
- Contact routes, contact details and form share the same design; the Services discussion button selects the project/consulting inquiry.
- The existing Web3Forms access key and submission logic are retained. Email, LinkedIn and GitHub links still use the original addresses.

## File structure and customization

- `index.html`: content of the five tabs.
- `css/portfolio.css`: shared layout, colors, buttons, typography and responsive styles.
- `js/home.js`: featured card selection, tab navigation, section anchors and browser history.
- `js/contact.js`: existing Web3Forms validation and submission.
- `images/`: original assets, including original dashboard screenshots.
- `projects/`: original project detail pages, unchanged.
- `css/home.css`, `css/style.css`, `css/case-study.css`, `css/contact.css`: original styles, retained for compatibility with the older project and site files.
- `js/script.js`: original legacy script, retained for compatibility.

## Publish to GitHub Pages

Back up any newer local changes before replacing files. Copy the contents of the extracted archive (not the enclosing directory) to the root of your GitHub Pages development branch. Preview it locally, then merge or deploy through your existing Pages configuration.

If your current repository is exactly V12, only these four files need updating:
- `index.html`
- `css/portfolio.css`
- `js/home.js`
- `README.md`

The project detail pages and original image files are intentionally unchanged. The production site opens the real project pages rather than the temporary preview dialogs.

## Verification and limitations

HTML structure, unique IDs, project asset references, balanced CSS braces, JavaScript syntax, featured-card selection and service row-count logic, card structure and original card content, preservation of existing experience and contact content, and ZIP integrity are checked. The local browser executable could not run, so browser rendering and live navigation have not been independently verified. No live form message was sent; test Web3Forms delivery with your own email before publishing. Any external dashboards, repository links, or images continue to depend on their original providers.
