# Support.Monster case study website

A 19-page website built as a case study: homepage, product, pricing, industry, comparison and integration pages, with lead tracking and a 90-day growth plan. It is not the official Support.Monster website.

- **Website:** <https://ughani1567.github.io/support-monster-zendesk/>
- **Main case study page:** <https://ughani1567.github.io/support-monster-zendesk/integrations/zendesk/>
- **All links as a PDF:** [`website-links.pdf`](website-links.pdf)

| File | What it is |
|---|---|
| [`src/`](src/) | Page content. Edit this, not the generated HTML |
| [`build.js`](build.js) | Turns `src/` into the HTML pages and `sitemap.xml` |
| [`assets/`](assets/) | Styles, scripts, font and images |
| [`GROWTH_PLAN.md`](GROWTH_PLAN.md) | Diagnosis, roadmap, programmatic SEO and AI search plan |
| [`TRACKING_SPEC.md`](TRACKING_SPEC.md) | Events, data-layer code and diagnostics |
| [`reports/`](reports/) | Mobile and desktop Lighthouse reports for the main page |

## Pages

| Section | Pages |
|---|---|
| Main menu | Home, Engineering, Solutions, How it works, Integrations, Pricing |
| Product | WhatsApp chatbot, marketing and calling |
| Industries | Financial services, healthcare, retail, travel |
| Compare | All comparisons, Zendesk, Respond.io, WATI, Interakt |
| Integrations | Zendesk |

## Change a page

1. Edit the page in `src/`.
2. Run `node build.js`. It needs Node.js and has no packages to install. The build stops if a page links to another page that doesn't exist.
3. Commit the source and the generated HTML. GitHub Pages publishes the `main` branch.

To preview it, run `npx serve .`. Add `?tracking_debug=1` to any page address to print tracking events in the console.

## Before any of this goes live on support.monster

- **Product check:** have the team confirm the copy. It is based on the public website and vendors' public docs. The "What gets written to Zendesk" table and the AI and staff tables on industry pages are suggested setups, not records of a deployment.
- **Results:** performance figures from the live industry pages are left out because no source is given for them.
- **Canonicals:** they point to the matching support.monster address. `/engineering`, `/solutions`, `/how-it-works`, `/integrations` and `/integrations/zendesk` do not exist there yet.
- **Share images:** `og:image` uses the GitHub Pages copy. Change `HOST` in `build.js` at launch.
- **Sitemap:** merge the entries into the existing sitemap. Don't replace the live file.
- **Tracking:** set the GTM container ID, and add the callback event described in the tracking spec.
- **Case study notice:** remove the bar at the top and the footer line.
- **Prices:** recheck competitor prices. They were last checked on 13 December 2026.

Plus Jakarta Sans is used under the SIL Open Font License. Support.Monster, Bykea, Meta, Zendesk, Respond.io, WATI and Interakt names and logos belong to their owners.
