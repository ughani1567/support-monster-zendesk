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

  // ---- Booking dialog: Calendly loads only when someone asks for it --------
  var dialog = $('booking');
  function calendarUrl() {
    var a = T.attribution;
    return 'https://calendly.com/maayr/30min?' + new URLSearchParams({
      embed_domain: location.hostname,
      embed_type: 'Inline',
      utm_source: a.source,
      utm_medium: a.medium,
      utm_campaign: a.campaign || 'integration_' + document.body.dataset.solution,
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
