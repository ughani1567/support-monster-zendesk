# 90-day organic growth plan for support.monster

**Goal:** qualified leads from organic search. Booked deployment reviews come first, then phone callbacks and live AI demos.

## Summary

| Question | Answer |
|---|---|
| What is wrong today? | People who know the brand find the site. Buyers who don't, don't. The homepage earned 25 of 28 clicks |
| What did I ship? | [`/integrations/zendesk`](integrations/zendesk/index.html), for teams that want to keep Zendesk and have someone run AI on top of it |
| What comes next? | Tracking and technical fixes in week 1, then nine more commercial pages in order of expected leads |
| How does it scale? | One reviewed template for integration pages, starting with Zendesk, Salesforce, Shopify and Genesys |
| How do we win AI citations? | Sourced facts, one consistent company record, and one original customer study |
| What should we expect by day 90? | 1,500 non-branded impressions a month and the first one or two organic bookings. [The arithmetic is here](#targets-and-the-arithmetic-behind-them) |

**Contents:** [1. Diagnosis](#1-diagnosis) · [2. Page roadmap](#2-90-day-page-roadmap) · [3. Programmatic SEO](#3-programmatic-seo-integration-pages) · [4. AI answers and E-E-A-T](#4-ai-answers-and-e-e-a-t-three-upgrades-for-days-160) · [5. Calendar, targets and risks](#5-calendar-targets-and-risks)

**Evidence used:** the Search Console export (26 October to 22 November 2026) and a check of 15 live product, industry and comparison pages on 13 December 2026. I had no keyword-volume tool, so the query order is judgement, not measured demand. Checking it is the first job in week 1.

**What is in this repository:** the Zendesk page is the main deliverable. A 19-page site surrounds it, so the menu leads to real pages. Where a URL already exists on support.monster, the version here is a proposed rewrite, not a finished replacement.

---

## 1. Diagnosis

### 1.1 What Search Console shows

**Totals:** 28 clicks from 120 impressions in 28 days.

| Period | Clicks | Impressions |
|---|---|---|
| First 14 days (26 October to 8 November) | 1 | 27 |
| Last 14 days (9 to 22 November) | 27 | 93 |

The site is being discovered, but these numbers are too small to judge any title or page by its CTR.

**By page type.** One search can show several pages, so these add up to more than 120 impressions.

| Page type | Clicks | Impressions | What it means |
|---|---|---|---|
| Homepage | 25 | 53 | Mostly people looking for the brand |
| Industry pages (4) | 1 | 50 | Visible, but rarely chosen |
| Privacy and terms | 1 | 37 | Legal pages are seen more than the comparison pages |
| WhatsApp marketing and calling | 0 | 26 | Average positions of 5 to 7, with no clicks |
| `/vs-` pages (4) | 0 | 18 | Three sit at average positions of 17 to 31 |
| Pricing | 1 | 17 | Seen, but the title only says "Pricing" |
| Compare hub | 1 | 8 | Average position of 3, with very few searches |

`/whatsapp-chatbot`, the page for the broadest commercial topic, does not appear in the export at all.

**By query**

| Finding | Data | What it means |
|---|---|---|
| Brand searches work | "support monster": 10 clicks from 11 impressions, position 1 | Nothing to fix |
| Most queries are hidden | Listed queries cover 29 of 120 impressions and 11 of 28 clicks | The report cannot prove demand for any topic |
| Competitor terms barely register | "wati pricing" at position 55 and "respond io pricing" at 82, one impression each | Google links the site to these topics but doesn't rank it |
| The name causes confusion | "monster whatsapp" and "whatsapp monster": 11 impressions, 0 clicks | Probably people looking for something else |

**By country and device**

| Finding | Data | What it means |
|---|---|---|
| Pakistan leads | 22 of 28 clicks, 57 impressions | Early leads are most likely here |
| The UK and UAE show early interest | 2 clicks each, from 4 and 3 impressions | Too small to prove anything, but worth targeting |
| The US sees the site but doesn't click | 9 impressions, 0 clicks, position 12.9 | Expect this to take longer than 90 days |
| Mobile gets fewer clicks than desktop | 11 clicks from 66 impressions, against 17 from 53 | Check titles and pages on a phone first |

**A caution about the good-looking positions.** Several inner pages show average positions of 5 to 7 with almost no clicks. Google may be listing them under the homepage for brand searches, which would not be commercial demand. To check, filter Search Console by each page and read its queries.

### 1.2 What the live site shows

| Finding | Why it matters | Fix |
|---|---|---|
| `/integrations` returns 404. The menu jumps to a homepage section | The main selling point has no page that can rank | Hub and Zendesk page built here |
| `/engineering`, `/solutions` and `/how-it-works` return 404. The menu jumps to homepage sections | These topics have no page to rank or link to | Pages built here |
| Adding a slash breaks a page: `/pricing` works, `/pricing/` returns 404 | Any link shared with a slash is lost | Redirect slash versions with a 301 |
| `/plans` and `/pricing` cover the same topic, and neither has a canonical | They compete with each other | Keep `/pricing`. Redirect `/plans` unless ads or the app depend on it |
| 8 of 15 pages have no canonical, including the homepage and pricing | Campaign links and copies have no declared original | Add a self-referencing canonical to each |
| `/whatsapp-chatbot` has about 320 words and no schema | It gives buyers and search engines little to go on | Rewrite (roadmap item 2) |
| `/vs-wati` shows WATI at $49 and $99 a month. WATI's own page showed $59 and $119 on 13 December 2026 | Wrong competitor prices weaken trust in the whole comparison | Corrected in the version built here |
| "Book a call" opens a Calendly menu with a GITEX meetup and a 15-minute option before the 30-minute slot | Visitors promised a deployment review have to guess | Link to the 30-minute event. Done here |
| No GA4 or GTM found in the HTML of the 15 pages | Leads cannot be traced to a page | See [TRACKING_SPEC.md](TRACKING_SPEC.md) |
| Industry pages claim results such as "18x more appointments" with no source | Buyers and AI tools can't verify them | Add the customer and method, or remove them |

### 1.3 Why I built the Zendesk page

I compared four options:

| Option | For | Against | Decision |
|---|---|---|---|
| **Zendesk integration page** | Close to a purchase, clear fit, no page exists | No Zendesk demand visible in Search Console yet | **Built** |
| WhatsApp chatbot rewrite | Broad topic, thin page today | Crowded results and mixed intent | Roadmap item 2 |
| Improve the `/vs-` pages | Content already exists | About 1,800 words each already. Links and authority are the likelier limit | Roadmap items 6 and 7 |
| Improve the homepage | Gets nearly all the traffic | Already wins its brand searches | Technical fixes only |

The reasons for choosing it:

1. **It fits the offer.** A team on Zendesk already has tickets, history and budget. What it lacks is someone to run the AI.
2. **There is a specific reason to buy.** Zendesk's own guide says a number added for WhatsApp messaging [can no longer receive WhatsApp calls](https://support.zendesk.com/hc/en-us/articles/4408842821786-Adding-WhatsApp-channels-to-the-Agent-Workspace). Support.Monster offers calls in the same thread.
3. **It fills a gap** instead of polishing a page that already exists.
4. **It is the template** for every other integration page.

**When I would change my mind:** if the page has fewer than 100 non-branded impressions 45 days after indexing, keep the template and move effort to whichever roadmap page is earning them.

**Overlap with `/vs-zendesk`:** that page is for people replacing Zendesk. This one is for people keeping it. In this build they link to each other, so each visitor can reach the right one. The live `/vs-zendesk` needs the same link at launch.

### 1.4 What I left out on purpose

| Query or page | Why |
|---|---|
| "support monster" | Already first, with a 91% CTR |
| "monster whatsapp", "whatsapp monster" | Unclear intent, probably not a buyer |
| "how to delete bykea account" | A Bykea customer's question. Answer it on Bykea's own site |
| "how to book a demo" | One click from one impression. Too general to build for |
| `/privacy` and `/terms` | Visible, but no buying intent |
| General articles such as "what is a chatbot" | They may bring readers, but few buyers |
| Longer `/vs-` pages | They are long enough. Correct the prices and add links first |

---

## 2. 90-day page roadmap

### 2.1 Ten queries, ranked by expected leads

Each query was scored from 1 (low) to 5 (high) on three things: how close the searcher is to buying, how well the offer fits, and how winnable the results look. The scores are my judgement.

| # | Query | URL | Action | Buying | Fit | Winnable | Total | Days |
|---|---|---|---|---|---|---|---|---|
| 1 | zendesk ai agent implementation | `/integrations/zendesk` | **Built.** Launch and link | 5 | 5 | 4 | 14 | 1–7 |
| 2 | whatsapp ai agent for customer support | `/whatsapp-chatbot` | **Draft built.** Rewrite | 5 | 5 | 3 | 13 | 8–20 |
| 3 | salesforce whatsapp ai integration | `/integrations/salesforce` | New page | 4 | 5 | 4 | 13 | 15–30 |
| 4 | managed ai customer support services | `/managed-ai-support` | New page | 5 | 5 | 3 | 13 | 20–35 |
| 5 | whatsapp business calling api provider | `/whatsapp-calling` | **Draft built.** Upgrade | 4 | 4 | 4 | 12 | 30–40 |
| 6 | respond.io alternative | `/vs-respond-io` | **Draft built.** Upgrade | 5 | 3 | 3 | 11 | 35–45 |
| 7 | wati alternative | `/vs-wati` | **Draft built.** Upgrade | 5 | 3 | 3 | 11 | 35–45 |
| 8 | shopify whatsapp customer support ai | `/integrations/shopify` | New page | 4 | 4 | 3 | 11 | 45–60 |
| 9 | ai voice agent for genesys | `/integrations/genesys` | New page | 4 | 3 | 3 | 10 | 60–75 |
| 10 | whatsapp ai support for banks | `/financial-services` | **Draft built.** Upgrade | 3 | 4 | 3 | 10 | 70–85 |

**Before starting:** in week 1, check every query in Keyword Planner for Pakistan, the UAE, the UK and the US. Then read the live results. If they show definitions and tutorials instead of products and vendors, the query is not commercial and should be replaced.

### 2.2 What each page must do

| # | Who is searching | What the page must answer | What it needs from the team |
|---|---|---|---|
| 1 | Support lead who uses Zendesk | Do we have to leave Zendesk? What does the AI write to tickets? | An engineer to confirm the ticket table |
| 2 | Support lead with a busy WhatsApp number | Can it do more than a menu bot? Who maintains it? | One real example and its result |
| 3 | Salesforce admin or operations lead | Which records does the AI read and change? | A confirmed list of objects and permissions |
| 4 | CTO without an AI team | What does the engineer do each week, and what does it cost? | A sample month of work |
| 5 | Company with customers who prefer to call | Is calling allowed in my country? Who pays? | Markets supported today |
| 6 | Respond.io customer who is tired of setup | What changes if we move? What is better there? | A real migration checklist |
| 7 | WATI customer who has hit a plan limit | What would we pay at our size? | A worked price for 3, 5 and 10 users |
| 8 | Shopify store owner | Can it check orders and issue refunds safely? | The refund approval rules |
| 9 | Contact centre manager | Can we keep Genesys and add AI after hours? | A confirmed integration and a call example |
| 10 | Bank or lender | Where is data kept? Who makes decisions? | Security answers approved by the team |

### 2.3 Title and main action for each page

| # | Suggested title | Main action |
|---|---|---|
| 1 | AI Agents for Zendesk, Run by Engineers | Book a review |
| 2 | WhatsApp AI Chatbot for Customer Support | Try the live AI agent |
| 3 | WhatsApp AI for Salesforce, Run by Engineers | Book a review |
| 4 | Managed AI Customer Support: Scope and Cost | Book a review |
| 5 | WhatsApp Business Calling API with AI Voice | Request a callback |
| 6 | Respond.io Alternative: Support.Monster Compared | Book a review |
| 7 | WATI Alternative Compared on Price and Setup | Book a review |
| 8 | Shopify WhatsApp Support with AI | Try the live AI agent |
| 9 | AI Voice Agent for Genesys | Request a callback |
| 10 | WhatsApp AI Support for Banks and Lenders | Book a review |

### 2.4 Ready to publish

A page goes live only when:

- [ ] The title, H1 and first paragraph match the query's intent
- [ ] It opens with a direct definition or answer
- [ ] Every price and competitor claim links to its source and shows a check date
- [ ] It has one main action, with a callback or demo as the second choice
- [ ] It has a canonical, valid schema, and FAQ schema that matches the visible text
- [ ] At least three relevant pages link to it
- [ ] It scores 90 or more on mobile Lighthouse, with no layout shift
- [ ] Its booking event has been tested

---

## 3. Programmatic SEO: integration pages

**Why integrations and not competitors?** Each system has different records, permissions and limits, so every page has something real to say. There are also few competitor pages left to add, and their facts go out of date quickly.

### 3.1 URLs and links

```
/integrations                    Hub: every live integration, grouped by type
├── /integrations/zendesk        Spoke: built
├── /integrations/salesforce     Spoke: days 15–30
├── /integrations/shopify        Spoke: days 45–60
├── /integrations/genesys        Spoke: days 60–75
└── /integrations/{system}       BigQuery, HubSpot, Freshdesk, Zoho, Dynamics 365
```

**One level only.** Pages such as `/integrations/zendesk/whatsapp/pakistan` would repeat the same content, so the engine does not create them.

| From | To | Rule |
|---|---|---|
| Main menu | Hub | Points to `/integrations`, not the homepage section |
| Hub | Every published spoke | One line of description, specific to that system |
| Spoke | Hub | Breadcrumb |
| Spoke | Up to three other spokes | Systems often used together, chosen by hand |
| Spoke | Pricing, plus the matching `/vs-` or industry page | Only when one exists |
| Homepage and product pages | The most relevant spoke | Descriptive link text, not "learn more" |

### 3.2 Data each page needs

Each page is built from one reviewed record. Swapping the product name is not enough to publish.

| Field | Zendesk (built) | Shopify (next example) | Rule |
|---|---|---|---|
| `system`, `type`, `slug` | Zendesk, helpdesk, `zendesk` | Shopify, store, `shopify` | Unique |
| `buyer_problem` | Needs AI on WhatsApp without leaving Zendesk | Staff answer "where is my order?" by hand | Written by a person |
| `objects_used` | Tickets, internal notes | Orders, refunds, customers | At least 3 rows on the page |
| `api_methods` | `POST /api/v2/tickets` | `refundCreate` | Checked against vendor docs |
| `auth_and_scopes` | OAuth, `tickets:read`, `tickets:write` | `read_orders`, `write_orders` | Checked against vendor docs |
| `native_limit` | A WhatsApp messaging number can't receive WhatsApp calls | Order access covers 60 days by default. Older orders need an approved `read_all_orders` scope | Source link and check date |
| `native_ai_option` | Zendesk AI agents, $1.50 to $2.00 per resolution | Research before writing | Source link and check date |
| `when_not_to_buy` | Mostly email, with an in-house admin | Few orders, or simple questions only | At least 2 honest reasons |
| `example_conversation` | Urdu voice note to ticket | Late order, then a refund that needs approval | Unique to the system |
| `planner_options` | Shopify, Salesforce, database | Courier, returns tool, helpdesk | Sets the review agenda |
| `faqs` | 7 | 5 to 7 | At least 4 specific to the system |
| `engineer_reviewer`, `checked_on` | To be confirmed by the team | To be confirmed by the team | Required |

Shopify facts come from its [access scopes](https://shopify.dev/docs/api/usage/access-scopes) and [refundCreate](https://shopify.dev/docs/api/admin-graphql/latest/mutations/refundCreate) documentation, checked on 13 December 2026. The 60-day limit shows why real fields matter: a store owner needs to know it, and no other integration page would say it.

### 3.3 What changes and what stays the same

| Same on every page | Different on every page |
|---|---|
| Layout, menu, footer and booking form | Problem, definition and opening paragraph |
| The four launch steps, in short form | Records read and written, permissions and limits |
| Price table and who bills for what | Comparison with the vendor's own AI |
| Meta Business Partner proof | Example conversation, FAQs and reasons not to buy |

### 3.4 Publishing gate

A page stays unpublished if any of these is true:

- a required field is empty
- a source link is dead
- less than 60% of the main text is unique compared with any other spoke
- no engineer has confirmed that the integration works as described

**What exists today:** [`build.js`](build.js) builds every page from shared templates, writes the sitemap, and stops if an internal link points to a missing page. The record format, uniqueness check and engineer sign-off above are designed but not coded yet.

**Release pace:** two or three pages at a time. Publish the next batch once most of the last one is indexed.

### 3.5 Canonicals, sitemap and freshness

| Topic | Rule |
|---|---|
| Canonical | Every spoke points to itself: `https://support.monster/integrations/{slug}`, with no trailing slash or parameters |
| Other versions | Slash, `http` and `www` versions redirect with a 301 |
| Planned pages | Not published and not in the sitemap. The hub shows them as plain text |
| Sitemap | `/sitemap-integrations.xml`, built from published records and listed in a sitemap index |
| `lastmod` | Changes only when the content does |
| Retired integrations | 301 to the closest alternative, or 410 if there is none |
| Freshness | Recheck prices, limits and API facts every 90 days, and show the date on the page |
| Overdue checks | If a check is more than 30 days late, hide the affected price until it is confirmed |
| E-E-A-T | Show the reviewing engineer's name and role. The built page has no named reviewer, because I won't invent one |

**When to prune:** if a spoke has had no non-branded impressions six months after indexing, improve it once. If that doesn't help, merge it into the hub and redirect it.

---

## 4. AI answers and E-E-A-T: three upgrades for days 1–60

### Upgrade 1. Sourced, dated facts on every commercial page (days 1–20)

**Why:** answer engines need a short passage they can quote and a source they can check.

1. Open each page with a 40 to 60 word definition that makes sense on its own.
2. Put comparisons in real HTML tables, not images.
3. Link each competitor claim to the vendor's page, with the date it was checked.
4. Remove or source the results on industry pages.

**Order:** Zendesk (done), then WhatsApp chatbot, pricing, WhatsApp calling and the four `/vs-` pages.

**Done when:** every price and competitor claim on those pages has a source and a date.

### Upgrade 2. One consistent company record (days 10–30)

**Why:** the name is easily confused with other "monster" brands. The company should be described the same way everywhere.

1. Use one `Organization` record across the site, with the ID `https://support.monster/#organization`, Bykea as parent, the logo and verified profiles.
2. Reference it from every `Service` and `WebPage`.
3. Add the missing canonicals.
4. Use the same one-sentence description on Bykea's site, LinkedIn and partner listings.

> Suggested description: Support.Monster, by Bykea, provides engineers who integrate, tune and maintain AI customer support on WhatsApp, voice and existing helpdesks.

**A note on FAQ schema:** it is included because the brief asks for it and it describes the content. [Google has reportedly stopped showing FAQ rich results](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html), so don't expect extra space in search.

**Done when:** every page passes a schema check and uses the same company record.

### Upgrade 3. Original evidence that others can cite (days 30–60)

**Why:** original figures give answer engines something they can't get elsewhere.

Publish one deployment study, from a customer who agrees or from Bykea's own support if approved:

| Include | Why |
|---|---|
| Monthly conversations, channels and languages | Shows the scale |
| Share of voice notes | Few vendors publish this |
| Time from start to launch | Answers a common buying question |
| Handoff rate, before and after | Shows the limits as well as the gains |
| How each figure was measured, and the dates | Makes it safe to cite |
| A named engineer and a customer quote | Real experience and accountability |

**Done when:** the study is live, linked from the homepage and product pages, and sent to relevant partners and trade publications.

### How to measure AI visibility

Each month, ask ChatGPT, Perplexity, Gemini and Google the same 15 questions. Record whether Support.Monster is mentioned, cited and described correctly. Answers vary, so run each one three times.

| Group | Questions |
|---|---|
| Finding a provider | Who can manage AI customer support for us? · Which companies run WhatsApp AI support as a service? · Best WhatsApp AI agent for customer support? · Who offers AI support in Urdu? · Who provides the WhatsApp Business Calling API? |
| Using existing systems | How do I add an AI agent to Zendesk? · Can Zendesk receive WhatsApp calls? · How do I connect WhatsApp AI to Salesforce? · Can AI answer Shopify order questions on WhatsApp? · Can I add an AI voice agent to Genesys? |
| Comparing and cost | What are the best Respond.io alternatives? · What are the best WATI alternatives? · How much does managed AI customer support cost? · Who pays for AI model usage in support tools? · What is Support.Monster? |

Track visits and bookings from AI tools with `lead_medium = ai_referral`. Google AI Overviews can't be separated this way, because they arrive as normal Google traffic.

---

## 5. Calendar, targets and risks

### Week by week

| Week | Pages | Technical and trust work |
|---|---|---|
| 1 | Launch Zendesk and the hub | GTM and GA4. Canonicals. Slash redirects. Booking links. Check all 10 queries |
| 2–3 | WhatsApp chatbot rewrite | Upgrade 1 on chatbot and pricing. Resolve `/plans` |
| 3–4 | Salesforce integration | Upgrade 2: company record |
| 4–5 | Managed AI support | Correct prices on all `/vs-` pages |
| 5–6 | WhatsApp calling | Collect data for the customer study |
| 6–7 | Respond.io and WATI alternatives | **Day 45 check** on the Zendesk page |
| 7–9 | Shopify integration | Upgrade 3: publish the study by day 60 |
| 9–11 | Genesys integration | Ask partners to link to the study |
| 11–12 | Financial services | 90-day recheck of every price |
| 13 | None | Review results, choose winners, plan the next quarter |

### Who needs to help

| Role | Needed for |
|---|---|
| Growth engineer | Pages, tracking, testing and reporting |
| Support.Monster engineer | Confirming integration facts, about one hour per page (estimate) |
| Sales | Saying which bookings are qualified, and why |
| Legal or security | Approving the bank page and the customer study |

### Targets, and the arithmetic behind them

These are planning targets, not forecasts.

| Measure | Now | Day 90 |
|---|---|---|
| Non-branded impressions per 28 days | Not measurable: most queries are hidden | 1,500 or more across commercial pages |
| Commercial pages with a canonical and tracking | 0 of 15 have both | All |
| Integration pages live and indexed on support.monster | 0 | 4 |
| Booked reviews from organic search per 28 days | Not tracked | 1 to 2 |

**Why only one or two bookings?** 1,500 impressions at a 3% CTR is 45 visits. If 3% of those book, that is between one and two bookings.

**What two bookings a week would take:** about 270 organic visits every 28 days at the same booking rate. That is about six times the day 90 target, so weekly leads from organic search are a goal for later quarters. Both 3% rates are assumptions. Replace them with real figures once tracking has run for a month.

### What could go wrong

| Risk | Early sign | Response |
|---|---|---|
| The queries have little demand | Week 1 check shows no volume | Replace the query, but keep the page template |
| Pages are indexed but don't rank | Positions stay above 20 after 45 days | Add internal links and earn links through the study |
| Traffic comes but nobody books | `booking_open` is near zero | Lead with the demo or callback. See the diagnostics in [TRACKING_SPEC.md](TRACKING_SPEC.md) |
| Integration pages look too similar | Pages are crawled but not indexed | Stop publishing and add system-specific detail |
| A fact is wrong or out of date | A missed check date | Hide it until someone confirms it |
| Engineers have no time to review | Drafts wait more than a week | Publish fewer pages. Never skip the review |

### At day 90

1. **Expand** pages with qualified bookings. Add related integrations and more proof.
2. **Improve** pages with visits but no bookings. Change the offer before the wording.
3. **Merge or rewrite** pages with impressions but no visits.
4. **Stop** work on topics with neither.
