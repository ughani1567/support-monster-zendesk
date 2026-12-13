(function () {
  'use strict';
  var T = window.SMTrack;
  var $ = function (id) { return document.getElementById(id); };

  // ---- Review planner ----------------------------------------------------
  var SYSTEM = {
    zendesk_only: 'Which ticket types in Zendesk the AI should handle first, based on your ticket history.',
    shopify: 'Shopify: which order lookups and refunds the AI may handle, and which need approval.',
    salesforce: 'Salesforce: which customer records the AI may read or update next to each Zendesk ticket.',
    database: 'BigQuery or AWS: which tables hold the answers, and how the AI gets read access.',
    custom: 'Your own system: what it exposes today and what our engineers would need to build.'
  };
  var CHANNEL = {
    whatsapp: 'Your WhatsApp number: current provider, verification and whether you want calls on it.',
    phone: 'Your phone lines: keeping your telephony while adding transcription and an after-hours voice agent.',
    web_app: 'Your site or app: branded chat and calling through our SDK or web widget.',
    social_email: 'Instagram, Facebook and email: what should land in one inbox, and who answers it.'
  };
  if ($('planner')) $('planner').addEventListener('change', function (e) {
    var system = this.elements.system.value;
    var channel = this.elements.channel.value;
    T.state.selected_integration = system;
    T.state.primary_channel = channel;
    if (e.target.name === 'system') $('a-system').textContent = SYSTEM[system];
    else $('a-channel').textContent = CHANNEL[channel];
    T.track('review_planner_select', { cta_location: 'planner' });
  });

  // ---- Pricing estimate ----------------------------------------------------
  // Managed service plans carry no platform fee, per support.monster/compare.
  // Whether they include the message allowance is not published, so extras are still counted.
  var calc = $('calc');
  function estimate() {
    var f = calc.elements;
    var whole = function (el, min) { return Math.max(min, Math.floor(Number(el.value)) || min); };
    var managed = Number(f.managed.value);
    var usd = function (n) { return '$' + n.toLocaleString('en-US'); };
    var parts = [
      [managed ? 'Managed service' : 'Standard plan', managed || 50],
      ['extra messages', Math.max(0, Number(f.messages.value) - 25000) / 10000 * 25],
      ['extra team members', (whole(f.seats, 1) - 5) * 10],
      ['extra workspaces', (whole(f.workspaces, 1) - 2) * 25]
    ].filter(function (p) { return p[1] > 0; });
    $('calc-total').textContent = usd(parts.reduce(function (sum, p) { return sum + p[1]; }, 0));
    $('calc-detail').textContent = parts.map(function (p) { return p[0] + ' ' + usd(p[1]); }).join(', ') + '.';
  }
  if (calc) {
    calc.addEventListener('input', estimate);
    calc.addEventListener('change', function (e) {
      T.track('pricing_estimate_change', { cta_location: 'calculator_' + e.target.name });
    });
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    estimate(); // the browser may restore earlier answers
  }

  // ---- Booking dialog: Calendly loads only when someone asks for it --------
  var dialog = $('booking');
  function calendarUrl() {
    var a = T.attribution;
    return 'https://calendly.com/maayr/30min?' + new URLSearchParams({
      embed_domain: location.hostname,
      embed_type: 'Inline',
      utm_source: a.source,
      utm_medium: a.medium,
      utm_campaign: a.campaign || document.body.dataset.pageCategory + '_' + document.body.dataset.solution,
      utm_content: [document.body.dataset.solution, T.state.selected_integration, T.state.primary_channel].join('__'),
      utm_term: a.term || ''
    });
  }
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-book]');
    if (!cta) return;
    T.state.cta_location = cta.dataset.cta;
    T.track('booking_open', { cta_location: cta.dataset.cta, form_provider: 'calendly' });
    if (!dialog.showModal || e.ctrlKey || e.metaKey || e.shiftKey) return; // the plain link still works
    e.preventDefault();
    var frame = document.createElement('iframe');
    frame.title = 'Choose a time for your deployment review';
    frame.src = calendarUrl();
    $('booking-frame').replaceChildren(frame);
    dialog.showModal();
  });
  $('booking-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });

  // ---- Mobile menu: close it after a jump to a section on this page --------
  var menu = document.querySelector('.nav-small');
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) menu.open = false;
  });

  // ---- Mobile booking bar: hidden while another booking button is on screen
  if ('IntersectionObserver' in window) {
    var onScreen = new Set();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (x) {
        if (x.isIntersecting) onScreen.add(x.target);
        else onScreen.delete(x.target);
      });
      $('sticky').classList.toggle('on', onScreen.size === 0);
    });
    [document.querySelector('.hero .actions'), $('book'), document.querySelector('.site-footer')]
      .forEach(function (el) { io.observe(el); });
  }
})();
