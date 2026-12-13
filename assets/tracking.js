/*
 * Lead tracking for Support.Monster commercial pages. Spec: TRACKING_SPEC.md
 * Works without GTM: events queue in window.dataLayer until a container loads.
 * Never push names, emails, phone numbers or free text into the dataLayer.
 */
(function () {
  'use strict';
  window.dataLayer = window.dataLayer || [];

  var script = document.currentScript;
  var debug = /[?&]tracking_debug=1/.test(location.search);
  var clip = function (v) { return v ? String(v).slice(0, 100) : undefined; };

  // ---- Attribution -------------------------------------------------------
  var SEARCH = /(^|\.)(google|bing|duckduckgo|ecosia|baidu|yandex|yahoo)\.[a-z.]+$/;
  var AI = /(^|\.)(chatgpt\.com|chat\.openai\.com|perplexity\.ai|gemini\.google\.com|copilot\.microsoft\.com|claude\.ai)$/;
  var FIRST_TOUCH_DAYS = 90;

  function read(store, key) {
    try { return JSON.parse(window[store].getItem(key)); } catch (e) { return null; }
  }
  function write(store, key, value) {
    try { window[store].setItem(key, JSON.stringify(value)); } catch (e) { /* storage blocked */ }
  }

  function currentTouch() {
    var q = new URLSearchParams(location.search);
    var host = '';
    try { host = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { /* bad referrer */ }
    var touch = { landing: location.pathname, ts: Date.now() };
    ['source', 'medium', 'campaign', 'content', 'term'].forEach(function (k) {
      var v = clip(q.get('utm_' + k));
      if (v) touch[k] = v;
    });
    if (touch.source || touch.medium) {
      touch.source = touch.source || '(not set)';
      touch.medium = touch.medium || '(not set)';
      return touch;
    }
    if (q.get('gclid')) { touch.source = 'google'; touch.medium = 'cpc'; return touch; }
    if (host && host !== location.hostname) {
      var search = host.match(SEARCH);
      // AI hosts first: gemini.google.com would also match the search pattern
      if (AI.test(host)) { touch.source = host; touch.medium = 'ai_referral'; }
      else if (search) { touch.source = search[2]; touch.medium = 'organic'; }
      else { touch.source = host; touch.medium = 'referral'; }
      return touch;
    }
    return null; // direct or internal navigation: keep the earlier touch
  }

  var direct = { source: '(direct)', medium: '(none)', landing: location.pathname, ts: Date.now() };
  var last = currentTouch() || read('sessionStorage', 'sm_last_touch') || direct;
  write('sessionStorage', 'sm_last_touch', last);

  var first = read('localStorage', 'sm_first_touch');
  if (!first || Date.now() - first.ts > FIRST_TOUCH_DAYS * 864e5) {
    first = last;
    write('localStorage', 'sm_first_touch', first);
  }

  // ---- Event push --------------------------------------------------------
  // The planner's preselected answers, or not_selected on pages without a planner
  var planner = document.getElementById('planner');
  var state = {
    selected_integration: planner ? planner.elements.system.value : 'not_selected',
    primary_channel: planner ? planner.elements.channel.value : 'not_selected',
    cta_location: undefined
  };

  function track(event, params) {
    var payload = Object.assign({
      event: event,
      page_path: location.pathname,
      page_category: document.body.dataset.pageCategory,
      selected_solution: document.body.dataset.solution,
      selected_integration: state.selected_integration,
      primary_channel: state.primary_channel,
      lead_source: last.source,
      lead_medium: last.medium,
      is_organic: last.medium === 'organic',
      utm_campaign: last.campaign,
      utm_content: last.content,
      utm_term: last.term,
      landing_page: last.landing,
      first_source: first.source,
      first_medium: first.medium,
      // Reset on every push so one event's values never leak into the next
      cta_location: undefined,
      chat_channel: undefined,
      lead_id: undefined,
      form_provider: undefined,
      section_name: undefined,
      question: undefined
    }, params);
    window.dataLayer.push(payload);
    if (debug) console.info('[tracking]', event, payload);
  }

  // ---- Primary conversion: a booking Calendly has confirmed ---------------
  var booked = {};
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data || typeof e.data.event !== 'string') return;
    if (e.data.event === 'calendly.date_and_time_selected') {
      track('booking_time_selected', { form_provider: 'calendly', cta_location: state.cta_location });
    }
    if (e.data.event !== 'calendly.event_scheduled') return;
    var uri = ((e.data.payload || {}).invitee || {}).uri || '';
    var id = uri.split('/').pop() || 'unknown';
    if (booked[id]) return;
    booked[id] = true;
    track('book_deployment_review', { form_provider: 'calendly', lead_id: clip(id), cta_location: state.cta_location });
  });

  // ---- Primary conversion: an accepted callback request -------------------
  // On support.monster, voice-widget.js should dispatch this event after its
  // API accepts the call. A click on "Request a callback" is only callback_open.
  window.addEventListener('sm:callback-accepted', function () {
    track('request_phone_callback', { form_provider: 'support_monster_callback' });
  });

  // ---- Clicks and micro-conversions --------------------------------------
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track]');
    if (el) track(el.dataset.track, { cta_location: el.dataset.cta, chat_channel: el.dataset.channel });
  });

  document.querySelectorAll('.faq details').forEach(function (d) {
    d.querySelector('summary').addEventListener('click', function () {
      if (!d.open) track('faq_open', { question: clip(d.querySelector('h3').textContent) });
    });
  });

  if ('IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (!x.isIntersecting) return;
        seen.unobserve(x.target);
        track('section_view', { section_name: x.target.id });
      });
    }, { rootMargin: '0px 0px -40% 0px' });
    ['systems', 'compare', 'cost', 'estimate', 'plans', 'plan'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) seen.observe(el);
    });
  }

  window.SMTrack = { track: track, state: state, attribution: last };

  // ---- GTM loader: only runs once a real container ID is set --------------
  var gtm = script ? script.dataset.gtmId : '';
  if (/^GTM-[A-Z0-9]+$/.test(gtm || '')) {
    window.addEventListener('load', function () {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://www.googletagmanager.com/gtm.js?id=' + gtm;
      document.head.appendChild(s);
    });
  }
})();
