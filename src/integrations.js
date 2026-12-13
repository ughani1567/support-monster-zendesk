// These two pages are written as HTML. FAQ schema is read from the same markup, so the two always match.
const fs = require('fs');
const path = require('path');
const read = (f) => fs.readFileSync(path.join(__dirname, f), 'utf8');
const faqOf = (html) => [...html.matchAll(/<summary><h3>(.*?)<\/h3><\/summary><p>(.*?)<\/p>/g)].map((m) => [m[1], m[2]]);

const hub = read('integrations.html');
const zendesk = read('zendesk.html');
const monthly = (name, p) => ({ '@type': 'Offer', name, url: 'https://support.monster/pricing', priceSpecification: { '@type': 'UnitPriceSpecification', ...p, priceCurrency: 'USD', unitText: 'MONTH' } });

module.exports = [{
  path: '/integrations', category: 'integration_hub', solution: 'all', collection: true, crumbs: [['Integrations']],
  name: 'AI support that works with the systems you already run',
  title: 'AI Support Integrations: Zendesk, Salesforce | Support.Monster',
  desc: 'Connect AI support to Zendesk, Salesforce, Shopify, Genesys, BigQuery and more. Our engineers build, tune and maintain the connection for you.',
  service: 'Managed AI support integrations',
  og: 'og-integrations.png', ogAlt: 'AI support that works with the systems you already run. Support.Monster by Bykea.',
  raw: hub, faq: faqOf(hub),
}, {
  path: '/integrations/zendesk', category: 'integration', solution: 'zendesk', crumbs: [['Integrations', '/integrations'], ['Zendesk']],
  name: 'AI agents for Zendesk, run by our engineers',
  title: 'AI Agents for Zendesk, Run by Engineers | Support.Monster',
  desc: 'Keep Zendesk. Our engineers add and run an AI agent for WhatsApp, voice notes and calls that works your tickets and hands over to your team.',
  service: 'Managed AI support for Zendesk',
  offers: [monthly('Standard platform plan', { price: '50' }), monthly('Managed service plans', { minPrice: '450' })],
  og: 'og-zendesk.png', ogAlt: 'AI agents for Zendesk, run by our engineers. Support.Monster by Bykea.',
  raw: zendesk, faq: faqOf(zendesk),
}];
