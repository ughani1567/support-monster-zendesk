# 90-day organic growth plan for support.monster

**Goal:** weekly qualified leads from organic search: booked deployment reviews first, then callbacks and live AI demos.

**Shipped:** [`/integrations/zendesk`](integrations/zendesk/index.html), a page for teams that want to keep Zendesk and have someone run AI on top of it. A small [`/integrations`](integrations/index.html) hub supports it, so the menu and breadcrumbs lead to a real page.

The repository also holds a full 19-page site around it: homepage, product, pricing, industry and comparison pages. Pages whose URL already exists on support.monster are proposed rewrites, not finished replacements. The Zendesk page remains the main deliverable.

**Evidence used:** the Search Console export (26 October to 22 November 2026) and a check of 15 live product, industry and comparison pages on 13 December 2026. I had no keyword-volume tool, so query priorities below are judgement, not measured demand. Step one of the roadmap is to check them.

## 1. Diagnosis

### What Search Console shows

| Finding | Data | What it means |
|---|---|---|
| Traffic is very small, but rising | 28 clicks from 120 impressions. The last 14 days had 27 of those clicks | Too little data to pick winners from CTR |
| Clicks are mostly branded | The homepage earned 25 clicks. "support monster" had 10 clicks from 11 impressions | People who know the name find it. Buyers who don't, don't |
| Most demand is hidden | Listed queries cover 29 of 120 impressions | The query report cannot prove demand for any topic |
| Commercial terms barely register | "wati pricing" at position 55 and "respond io pricing" at 82, one impression each | Google links the site to these topics but doesn't rank it |
| Comparison pages get no clicks | Four `/vs-` pages: 18 impressions, 0 clicks. Three sit at positions 17 to 31 | The content exists. Authority and links are the likelier limit |
| Geography is narrow | Pakistan: 22 of 28 clicks. United States: 9 impressions, 0 clicks | Expect early leads from Pakistan, the UAE and the UK |
| Legal pages take up visibility | `/privacy` and `/terms`: 37 page impressions | There are too few strong commercial pages |

### What the live site shows

| Finding | Why it matters | Fix |
|---|---|---|
| `/integrations` returns 404. The menu item jumps to a homepage section | The main selling point has no page that can rank | Hub and Zendesk page built here. More integration pages follow |
| "Book a call" opens a general Calendly menu that lists a GITEX meetup and a 15-minute option before the 30-minute slot | Visitors promised a deployment review have to guess which to choose | Link to the 30-minute event (done on this page). Apply it site-wide |
| No GA4 or GTM found in the HTML of the 15 pages | Leads cannot be traced to a page or query | See [TRACKING_SPEC.md](TRACKING_SPEC.md) |
| 8 of 15 pages have no canonical tag, including the homepage and pricing | Duplicate URLs, such as campaign links, have no declared original | Add a self-referencing canonical to each |
| `/whatsapp-chatbot` has about 320 words, no schema and no impressions in the export | It is the page for the broadest commercial topic | Rewrite it (roadmap item 2) |
| `/vs-wati` shows outdated WATI prices: $49 and $99 a month, against $59 and $119 on WATI's own page on 13 December 2026 | Wrong competitor prices weaken trust in the whole comparison | Corrected in the version built here. Recheck all competitor prices every 90 days |
| `/engineering`, `/solutions` and `/how-it-works` return 404. The menu items jump to homepage sections | None of these topics has a page that can rank or be linked to | Pages built here |

### Why the Zendesk page

1. **It fits the offer.** A team on Zendesk already has tickets, history and budget. What it lacks is someone to run the AI.
2. **There is a specific reason to buy.** Zendesk's own guide says a number added for WhatsApp messaging [can no longer receive WhatsApp calls](https://support.zendesk.com/hc/en-us/articles/4408842821786-Adding-WhatsApp-channels-to-the-Agent-Workspace). Support.Monster offers calls in the same thread.
3. **It fills a gap** instead of polishing a page that already exists.
4. **It is the template** for the other integration pages in section 3.

The case against it: Search Console shows no Zendesk demand yet. If the page has fewer than 100 non-branded impressions 45 days after indexing, keep the template and move effort to whichever roadmap page is earning them.

### What I would leave alone, and why

- **The length of the live `/vs-` pages.** They already have about 1,800 words, tables and FAQs. Correct the prices and add links first. The shorter versions in this repository are an alternative to test, not a reason to delete that copy.
- **"support monster".** It already ranks first with a 91% CTR.
- **"monster whatsapp" and "whatsapp monster".** 11 impressions and no clicks. The intent is unclear and probably not a buyer.
- **"how to delete bykea account".** A Bykea consumer query. It should be answered on Bykea's own site.
- **`/privacy` and `/terms`.** Visible, but with no buying intent.

**Overlap with `/vs-zendesk`:** that page serves people replacing Zendesk. This one serves people keeping it. The new page links to the comparison, and `/vs-zendesk` should link back from "Can I use Support.Monster with Zendesk?".

## 2. 90-day page roadmap

Ranked by expected leads: how close the searcher is to buying, how well the offer fits, and how winnable the query looks. In week 1, check every query in Keyword Planner for Pakistan, the UAE, the UK and the US, and look at the live results. Reorder if the data disagrees.

| # | Query | URL | Action | Days |
|---|---|---|---|---|
| 1 | zendesk ai agent implementation | `/integrations/zendesk` | **Built.** Launch, request indexing, link from the homepage and `/vs-zendesk` | 1–7 |
| 2 | whatsapp ai agent for customer support | `/whatsapp-chatbot` | **Draft built.** Rewrite around the managed service. Add pricing, proof, schema and a canonical | 8–20 |
| 3 | salesforce whatsapp ai integration | `/integrations/salesforce` | New page from the Zendesk template | 15–30 |
| 4 | managed ai customer support services | `/managed-ai-support` | New page: what the engineer does each week, scope, cost and first month | 20–35 |
| 5 | whatsapp business calling api provider | `/whatsapp-calling` | **Draft built.** Add supported markets, costs, a comparison table and a canonical | 30–40 |
| 6 | respond.io alternative | `/vs-respond-io` | **Draft built.** Add "alternative" wording, a switching plan and links from new pages | 35–45 |
| 7 | wati alternative | `/vs-wati` | **Draft built.** Same as above, plus a worked price example | 35–45 |
| 8 | shopify whatsapp customer support ai | `/integrations/shopify` | New page covering order status and refund approval | 45–60 |
| 9 | ai voice agent for genesys | `/integrations/genesys` | New page for teams keeping their telephony | 60–75 |
| 10 | whatsapp ai support for banks | `/financial-services` | **Draft built.** Upgrade. It already has 18 impressions at position 7. Add data handling, handoff and a canonical | 70–85 |

**Days 1–7, before any new page:** install GTM and GA4, add missing canonicals, and link every booking button to the 30-minute event.

**Days 85–90:** compare booked reviews per page. Expand the winners, and merge or rewrite pages with impressions but no bookings.

## 3. Programmatic SEO: integration pages

### URLs and links

```
/integrations                    Hub: every live integration, grouped by type
/integrations/{system}           Spoke: zendesk, salesforce, shopify, genesys, bigquery ...
```

One level only. Pages such as `/integrations/zendesk/whatsapp/pakistan` would repeat the same content, so the engine does not create them.

- **Hub to spoke:** the hub links to every published spoke with a one-line, system-specific description.
- **Spoke to hub:** breadcrumb link on every page.
- **Spoke to spoke:** up to three systems often used together, chosen by hand. Zendesk links to Shopify and Salesforce.
- **Spoke to money pages:** pricing, plus the matching `/vs-` or industry page when one exists.
- **Into the engine:** the main menu points to `/integrations`, not the homepage section.

Start with the systems the site already says it supports: Zendesk, Salesforce, Shopify, Genesys, BigQuery, HubSpot, Freshdesk, Zoho and Dynamics 365.

### Data each page needs

Each page is built from one reviewed record. Swapping the product name is not enough to publish.

| Field | Zendesk example | Rule |
|---|---|---|
| `system`, `type`, `slug` | Zendesk, helpdesk, `zendesk` | Unique |
| `buyer_problem` | Needs AI on WhatsApp without leaving Zendesk | Written by a person |
| `objects_written` | Tickets, internal notes | At least 3 rows |
| `api_methods` | `POST /api/v2/tickets` | Checked against vendor docs |
| `auth_and_scopes` | OAuth, `tickets:read`, `tickets:write` | Checked against vendor docs |
| `native_ai_option` | Zendesk AI agents, $1.50 to $2.00 per resolution | Source link and check date |
| `native_limit` | A WhatsApp messaging number can't receive WhatsApp calls | Source link and check date |
| `when_not_to_buy` | Mostly email, with an in-house admin | At least 2 honest reasons |
| `example_conversation` | Urdu voice note to ticket | Unique to the system |
| `planner_options` | Shopify, Salesforce, database | Sets the review agenda |
| `faqs` | 5 to 7 | At least 4 specific to the system |
| `engineer_reviewer`, `checked_on` | Named engineer, date | Required |

**Publishing gate.** The build fails, and the page stays unpublished, if any of these is true:

- a required field is empty or a source link is dead
- less than 60% of the main text is unique compared with any other spoke
- no engineer has confirmed that the integration works as described

Release two or three pages at a time. Publish the next batch once most of the last one is indexed.

### Canonicals, sitemap and freshness

- **Canonical:** every spoke points to itself: `https://support.monster/integrations/{slug}`, with no trailing slash or parameters. Other versions redirect with a 301.
- **Planned pages:** not published and not in the sitemap. The hub shows them only as plain text.
- **Sitemap:** `/sitemap-integrations.xml`, generated from published records and listed in a sitemap index. `lastmod` changes only when the content does.
- **Retired integrations:** 301 to the closest alternative, or return 410 if there is none.
- **Freshness:** recheck vendor prices, limits and API facts every 90 days, and show the date on the page. If a check is more than 30 days overdue, hide the affected price until it is confirmed.
- **E-E-A-T:** show the reviewing engineer's name and role once the team agrees who that is. The shipped page has no named reviewer, because I won't invent one.

## 4. AI answers and E-E-A-T: three upgrades for days 1–60

**1. Sourced, dated facts on every commercial page (days 1–20).**
Open each page with a 40 to 60 word definition. Put comparisons in real HTML tables, and link each competitor claim to the vendor's page with a check date. The Zendesk page works this way now. Apply it to the `/vs-` pages, which list sources only at the bottom.

**2. One consistent company entity (days 10–30).**
Use one `Organization` record across the site (`https://support.monster/#organization`) with Bykea as parent, the logo and verified profiles. Reference it from every `Service` and `FAQPage`. Add the missing canonicals, and describe the company the same way on Bykea's site and partner listings. FAQ markup is included because the brief asks for it and it describes the content. [Google has reportedly stopped showing FAQ rich results](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html), so don't expect extra space in search.

**3. First-party evidence that others can cite (days 30–60).**
Publish one deployment study from a consenting customer, or from Bykea's own support if approved: languages, share of voice notes, time to go live, handoff rate, and how each was measured. Add a named engineer and the method. Original figures give answer engines something they cannot get elsewhere.

**How to measure it:** each month, ask ChatGPT, Perplexity, Gemini and Google the same 15 buyer questions and log whether Support.Monster is cited and described correctly. Track visits and bookings with `lead_medium = ai_referral`.

## Targets to review at day 90

These are planning targets, not forecasts.

| Measure | Now | Day 90 |
|---|---|---|
| Non-branded impressions per 28 days | Not measurable: most queries are hidden | 1,500 or more across commercial pages |
| Commercial pages with a canonical and tracking | 0 of 15 have both | All |
| Integration pages live and indexed on support.monster | 0 | 4 |
| Booked reviews from organic per week | Not tracked | 2 or more |
