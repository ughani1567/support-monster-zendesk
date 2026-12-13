# Analytics and lead attribution spec

Code: [`assets/tracking.js`](assets/tracking.js) (events and attribution) and [`assets/page.js`](assets/page.js) (booking dialog and planner).

**Main rule: a click is not a lead.** `book_deployment_review` fires only when Calendly confirms a booking. Opening the calendar is a separate event, so the drop-off between the two is visible.

**See it working:** add `?tracking_debug=1` to the page URL and open the browser console. Each event is printed as it happens. No GTM container is connected yet, because I don't have the real ID. Until one is set, events queue in `window.dataLayer` and nothing is sent.

## 1. Events

### Leads: mark these as key events in GA4

| Event | Fires when | Extra parameters |
|---|---|---|
| `book_deployment_review` | Calendly reports `calendly.event_scheduled` | `lead_id`, `form_provider`, `cta_location` |
| `request_phone_callback` | The callback service accepts the request | `form_provider` |

### Product triggers

| Event | Fires when | Extra parameters |
|---|---|---|
| `start_live_ai_demo` | Visitor clicks through to the live AI demo | `cta_location` |
| `whatsapp_or_social_chat_click` | Visitor opens WhatsApp or a social chat | `chat_channel`, `cta_location` |

### Micro-conversions

| Event | Fires when | Extra parameters |
|---|---|---|
| `booking_open` | A booking button is clicked | `cta_location`, `form_provider` |
| `booking_time_selected` | A date and time are picked in Calendly | `cta_location`, `form_provider` |
| `callback_open` | "Request a callback" is clicked | `cta_location` |
| `review_planner_select` | A planner answer changes | `cta_location` |
| `section_view` | The systems, comparison, cost, price estimate, plans or booking section is first seen | `section_name` |
| `integration_select` | An integration is opened from the hub | `cta_location` |
| `pricing_estimate_change` | An answer in the pricing calculator changes | `cta_location`, such as `calculator_seats` |
| `pricing_click` | The pricing link is clicked | `cta_location` |
| `faq_open` | A question is opened | `question` |

**Funnel:** `page_view` → `section_view` (plan) → `booking_open` → `booking_time_selected` → `book_deployment_review`

### Parameters sent with every event

| Parameter | Example | Notes |
|---|---|---|
| `page_path` | `/integrations/zendesk` | No query string |
| `page_category` | `integration` | From `<body data-page-category>`. Others: `home`, `product`, `pricing`, `industry`, `comparison`, `comparison_hub`, `integration_hub` |
| `selected_solution` | `zendesk` | From `<body data-solution>`. The homepage and integrations hub send `all` |
| `selected_integration` | `shopify` | Planner answer. Default `zendesk_only`, or `not_selected` on pages without the planner |
| `primary_channel` | `whatsapp` | Planner answer. Default `whatsapp`, or `not_selected` on pages without the planner |
| `lead_source`, `lead_medium` | `google`, `organic` | This session |
| `is_organic` | `true` | `lead_medium` is `organic` |
| `utm_campaign`, `utm_content`, `utm_term` | `q1_zendesk` | Only when present in the URL |
| `landing_page` | `/integrations/zendesk` | First page of the session |
| `first_source`, `first_medium` | `chatgpt.com`, `ai_referral` | First visit, kept for 90 days |

The planner defaults are sent even if the visitor never touches it. Treat the answers as chosen only in sessions with `review_planner_select`.

`page_category`, `selected_solution` and `cta_location` help reports most, so register them as event-scoped custom dimensions first.

## 2. Data-layer code

This is the code that runs on the primary conversion, shortened from `tracking.js`:

```js
window.addEventListener('message', function (e) {
  // Accept messages from Calendly only, so another frame can't fake a lead
  if (e.origin !== 'https://calendly.com' || !e.data) return;
  if (e.data.event !== 'calendly.event_scheduled') return;

  var id = e.data.payload.invitee.uri.split('/').pop();
  if (booked[id]) return; // one event per booking
  booked[id] = true;

  window.dataLayer.push({
    event: 'book_deployment_review',
    page_path: location.pathname,
    page_category: 'integration',
    selected_solution: 'zendesk',
    selected_integration: state.selected_integration,
    primary_channel: state.primary_channel,
    lead_source: last.source,
    lead_medium: last.medium,
    is_organic: last.medium === 'organic',
    utm_campaign: last.campaign,
    landing_page: last.landing,
    first_source: first.source,
    first_medium: first.medium,
    form_provider: 'calendly',
    cta_location: state.cta_location,
    lead_id: id
  });
});
```

A test run with a simulated Calendly response, a Google referrer and "Shopify" and "Phone" selected produced:

```json
{
  "event": "book_deployment_review",
  "page_path": "/integrations/zendesk/",
  "page_category": "integration",
  "selected_solution": "zendesk",
  "selected_integration": "shopify",
  "primary_channel": "phone",
  "lead_source": "google",
  "lead_medium": "organic",
  "is_organic": true,
  "landing_page": "/integrations/zendesk/",
  "first_source": "google",
  "first_medium": "organic",
  "cta_location": "planner",
  "lead_id": "INV123",
  "form_provider": "calendly"
}
```

### How attribution is decided

The first match wins:

1. UTM parameters in the URL
2. `gclid` → `google / cpc`
3. Referrer is an AI assistant (ChatGPT, Perplexity, Gemini, Copilot, Claude) → `ai_referral`
4. Referrer is a search engine → `organic`
5. Any other external referrer → `referral`
6. Earlier source from the same session, otherwise `(direct) / (none)`

The same source, medium and campaign are passed to Calendly with `utm_content={solution}__{integration}__{channel}`, so sales can see them on the booking.

**Limits:** browsers send the referrer's domain, never the search query. Query data comes from Search Console, joined by landing page. Google AI Overviews count as `google / organic`, because the referrer is the same.

### Callbacks

The callback form is on the live homepage, so this page can only record `callback_open`. To record the lead at launch, add one line to `voice-widget.js` where the `/call` request succeeds:

```js
window.dispatchEvent(new CustomEvent('sm:callback-accepted'));
```

`tracking.js` listens for it and pushes `request_phone_callback`. It must be loaded on the homepage too.

### GTM and GA4 setup

1. Put the real container ID in `data-gtm-id` on the `tracking.js` script tag.
2. In GTM, create a Data Layer Variable for each parameter above.
3. Add one Custom Event trigger per event, or one regex trigger listing all event names.
4. Add a GA4 Event tag with the event name `{{Event}}` and the parameters mapped.
5. In GA4, mark the two lead events as key events and register the custom dimensions.
6. Test in GTM Preview and GA4 DebugView with one real booking, then cancel it.

### Privacy and data quality

- Never push names, emails, phone numbers or free text. `lead_id` is Calendly's own reference.
- Attribution is kept in the visitor's browser (`sm_last_touch`, `sm_first_touch`). Where consent is required, set Google Consent Mode defaults before GTM loads, and load `tracking.js` storage only after consent.
- Ad blockers and bookings made in a new tab will be missed. Use a Calendly `invitee.created` webhook as the true lead count, and match it to GA4 on `lead_id`.

## 3. Diagnostics: 2,500+ impressions, zero bookings

Work in this order. Each check tells you whether to move on.

### Check 1. Search Console: are the right pages indexed, and do the right searches bring clicks?

**First, indexing.** 2,500 impressions prove that some pages are indexed, not that the important ones are. Open the Pages report, then run URL Inspection on each commercial page.

| What you see | Likely cause | Do this |
|---|---|---|
| "Discovered – currently not indexed" | Google knows the URL but hasn't crawled it | Link to it from the homepage and the hub, and check it is in the sitemap |
| "Crawled – currently not indexed" | Google read it but chose not to index it, often because it is thin or similar to another page | Add detail specific to that page, or merge it |
| "Duplicate, Google chose different canonical than user" | Google prefers another URL | Compare the Google-selected canonical with yours, then fix the tag, links and redirects |
| "Alternate page with proper canonical tag" | Normal for campaign links. A problem only if it is the main URL | Make sure the main URL points its canonical to itself |
| "Not found (404)" | A wrong or old URL, such as `/pricing/` with a slash | Redirect it with a 301 |
| Indexed, but the booking button is missing from the tested page's screenshot | Google can't load part of the page | Check blocked files and script errors |

After a fix, request indexing once and check again in a week or two. Asking repeatedly doesn't speed it up.

**Then, searches and clicks.** Filter to the commercial pages, exclude branded queries, then look at queries, countries and position.

| What you see | Likely cause | Do this |
|---|---|---|
| Impressions from how-to or login queries | Wrong intent | Refocus the title, H1 and opening on buyers |
| Right queries, position above 10 | Ranking | Add internal links and stronger proof before touching the form |
| Right queries, top 10, low CTR | Weak snippet | Rewrite the title and description, and compare with the live results |
| Impressions on the wrong URL | Overlap or canonical problem | Inspect the URL, then fix canonicals and links |

Do the arithmetic before blaming the page. 2,500 impressions at a 1% CTR is 25 visits. At a 2% booking rate that is half a booking a month, so zero could be normal. If clicks are the problem, stop here and fix that.

### Check 2. GA4: is the funnel broken, or only the tracking?

First compare Calendly's own bookings with `book_deployment_review`.

| What you see | Likely cause | Do this |
|---|---|---|
| Calendly has bookings, GA4 has none | Tracking | Test the Calendly message, GTM trigger and consent settings |
| Organic clicks in Search Console, few GA4 sessions | Tag or consent loss | Check GTM loads on the landing page |
| Sessions, but few `section_view` events | Visitors leave early | Go to check 3, starting with the first screen |
| `booking_open`, but no `booking_time_selected` | Calendar problem | Check loading, open slots and time zones |
| `booking_time_selected`, but no booking | Calendly form | Remove questions and test on a phone |

### Check 3. On-page CRO: can a buyer finish on a phone?

1. Make a full test booking on a mid-range Android phone over mobile data. Confirm the 30-minute event opens, shows slots this week in the buyer's time zone, and sends a confirmation.
2. Check that the first screen matches the top query and shows a booking button.
3. Watch 10 to 20 session recordings, with consent, or run five short buyer calls. Look for the question the page leaves open: price, security or proof.
4. Compare `callback_open`, `start_live_ai_demo` and WhatsApp clicks with `booking_open`. If those are healthy, buyers are interested but not ready for a meeting, so lead with the demo or callback.

Change one thing at a time. At this traffic level an A/B test won't reach a reliable result, so judge by the funnel step you meant to fix.
