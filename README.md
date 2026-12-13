# Support.Monster: AI agents for Zendesk

A case study build: one commercial landing page with its integrations hub, lead tracking and a 90-day growth plan. It is not the official Support.Monster website.

**Live page:** <https://ughani1567.github.io/support-monster-zendesk/integrations/zendesk/>

| File | What it is |
|---|---|
| [`integrations/zendesk/index.html`](integrations/zendesk/index.html) | The main page |
| [`integrations/index.html`](integrations/index.html) | Integrations hub that links to it |
| [`assets/`](assets/) | Styles, scripts, font and images |
| [`GROWTH_PLAN.md`](GROWTH_PLAN.md) | Diagnosis, roadmap, programmatic SEO and AI search plan |
| [`TRACKING_SPEC.md`](TRACKING_SPEC.md) | Events, data-layer code and diagnostics |
| [`reports/`](reports/) | Mobile Lighthouse report for the live page |

Plain HTML, CSS and JavaScript, with no build step or dependencies. Deploy the repository root to any static host.

## Run it

```
npx serve .
```

Then open `/integrations/zendesk/`. Add `?tracking_debug=1` to print tracking events in the console.

## Before it goes live on support.monster

- **Share image:** `og:image` points to the GitHub Pages copy so previews work today. Change it to the support.monster address at launch.
- **Canonicals:** they point to `https://support.monster/integrations` and `/integrations/zendesk`, where the pages are meant to live. Those URLs do not exist yet.
- **Sitemap:** add the two entries to the existing sitemap. Don't replace the live file.
- **Tracking:** set the GTM container ID, and add the callback event described in the tracking spec.
- **Product check:** have a Support.Monster engineer confirm the "What gets written to Zendesk" table. It is a typical setup based on Zendesk's public API docs, not a record of an existing deployment.

Plus Jakarta Sans is used under the SIL Open Font License. Support.Monster, Bykea, Meta and Zendesk names and logos belong to their owners.
