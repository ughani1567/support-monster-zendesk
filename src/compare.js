const { section, steps, table, fit, links, note } = require('./parts');

const CHECKED = '<time datetime="2026-12-13">13 December 2026</time>';
const a = (u, t) => `<a href="${u}" rel="noopener">${t}</a>`;
const disclaimer = (n) => ` Features and prices can change, so confirm them with ${n}. Product names belong to their owners. No affiliation or endorsement is implied.`;
const us = {
  who: 'Our engineers, on a managed service plan',
  ai: 'You choose the model and pay its usage directly',
  price: '$50 a month, with 25,000 messages',
  meta: 'Passed through with no markup',
};
const move = section('move', 'How a move works', 'Your team keeps answering customers while we build.', steps([
  ['Scope', 'Review your channels, volumes and systems.'],
  ['Connect', 'Set up WhatsApp access and connect your tools.'],
  ['Train', 'Build the AI on your own ticket history.'],
  ['Go live', 'Launch, then review the conversations with you.'],
]));
const crumbs = (n) => [['Compare', '/compare'], [n]];

const hub = {
  path: '/compare', category: 'comparison_hub', solution: 'compare', collection: true, crumbs: [['Compare']],
  name: 'Compare Support.Monster with other platforms',
  title: 'Support.Monster vs Zendesk, WATI, Respond.io and Interakt',
  desc: 'Compare Support.Monster with Zendesk, Respond.io, WATI and Interakt on price, AI billing, WhatsApp calling and who does the work.',
  h1: 'Compare support platforms, <span class="accent">including when to pick another one</span>',
  lead: 'The main difference is who does the work. Most platforms give you software to configure. Support.Monster adds engineers who can build and run it.',
  body: section('compare', 'Side by side', 'Entry prices are for one month, billed monthly in US dollars.', table('compare', ['Platform', 'Best for', 'Entry price', 'Who sets it up'], [
    ['Support.Monster', 'Teams that want AI support run for them', '$50', 'You, or our engineers on a managed plan'],
    ['Zendesk', 'One suite for tickets, email, chat and phone', '$25 per agent (Support Team)', 'You, or paid Professional Services'],
    ['Respond.io', 'Teams that want to build their own chat workflows', '$79, 5 users', 'You, or a partner'],
    ['WATI', 'Small teams focused on WhatsApp', '$59, 3 users', 'You, or paid services'],
    ['Interakt', 'Small online brands on WhatsApp and Instagram', '$12 (one channel)', 'You'],
  ]))
  + section('each', 'Read the full comparison', '', links([
    ['/vs-zendesk', 'vs Zendesk', 'A full helpdesk suite. You can also use both.'],
    ['/vs-respond-io', 'vs Respond.io', 'A self-serve inbox with strong workflows.'],
    ['/vs-wati', 'vs WATI', 'A WhatsApp-first team inbox.'],
    ['/vs-interakt', 'vs Interakt', 'WhatsApp and Instagram for small brands.'],
  ])),
  faq: [
    ['How are these comparisons made?', 'They use each vendor’s own pricing and help pages. Every comparison lists its sources and the date they were checked.'],
    ['When is a self-serve platform the better choice?', 'When your needs are simple and someone on your team has time to build, test and maintain the AI.'],
    ['Can Support.Monster work with our current helpdesk?', 'Yes. It connects to systems including Zendesk, Salesforce, HubSpot, Freshdesk, Zoho, Genesys and Dynamics 365.'],
    ['Are prices directly comparable?', 'Not exactly. Some platforms charge per agent, some per plan and some per contact. AI usage and WhatsApp charges can also be separate.'],
  ],
  sources: `Prices checked on ${CHECKED} against the ${a('https://www.zendesk.com/pricing/', 'Zendesk')}, ${a('https://respond.io/pricing', 'Respond.io')}, ${a('https://www.wati.io/en/pricing/', 'WATI')} and ${a('https://www.interakt.shop/pricing/', 'Interakt')} pricing pages.` + disclaimer('each vendor'),
  cta: ['Want a straight answer?', 'Tell us what you use today. If another tool fits you better, we’ll say so.'],
};

const zendesk = {
  path: '/vs-zendesk', category: 'comparison', solution: 'vs_zendesk', crumbs: crumbs('Zendesk'),
  name: 'Support.Monster vs Zendesk',
  title: 'Support.Monster vs Zendesk: Replace It or Use Both?',
  desc: 'Compare Support.Monster and Zendesk on pricing, AI billing, WhatsApp calling and setup, and see when it makes sense to use both.',
  h1: 'Support.Monster vs <span class="accent">Zendesk</span>',
  lead: 'Zendesk is a full helpdesk suite. Support.Monster is WhatsApp-first AI support that engineers can run for you. Many teams don’t need to choose.',
  body: section('decide', 'Replace it, or use both?', '', fit(
    ['Use both if', ['Your team already works in Zendesk', 'You want AI on WhatsApp and calls', 'You need to keep your ticket history and reports']],
    ['Consider replacing it if', ['Nearly all your support happens on WhatsApp', 'You use few of Zendesk’s ticketing features', 'Per-agent pricing is getting expensive']],
  ) + '\n' + note('Keeping Zendesk? <a href="{{/integrations/zendesk}}">See how the integration works</a>.'))
  + section('compare', 'Feature comparison', '', table('compare', ['Topic', 'Support.Monster', 'Zendesk'], [
    ['Main purpose', 'AI support on WhatsApp, voice and social', 'Ticketing across email, chat, phone and social'],
    ['Entry price', us.price, 'Support Team $25 per agent. Suite Team, with messaging, $69 per agent'],
    ['Who builds and tunes it', us.who, 'Your team, or paid Professional Services'],
    ['AI billing', us.ai, '$1.50 to $2.00 per automated resolution beyond your allowance'],
    ['WhatsApp calls', 'Yes, where Meta allows', 'A number added for messaging can’t receive WhatsApp calls'],
    ['Ticketing and help centre', 'Not a full helpdesk. Connects to yours', 'Built in'],
  ], 1)) + move,
  faq: [
    ['Can we use Support.Monster with Zendesk?', 'Yes. Zendesk can stay your ticketing system while Support.Monster adds AI on WhatsApp, voice notes and calls.'],
    ['Which one costs less?', 'It depends on team size. Zendesk charges per agent, while Support.Monster’s Standard plan is $50 a month with 5 team members. AI usage and WhatsApp charges are separate in both cases.'],
    ['Is Support.Monster a full Zendesk replacement?', 'Not for every team. If you rely on email ticketing, a help centre or a large app marketplace, Zendesk is stronger.'],
    ['Does Zendesk support WhatsApp calls?', 'Zendesk’s guide says that once a number is added for WhatsApp messaging, it can no longer receive WhatsApp calls.'],
  ],
  sources: `Zendesk facts checked on ${CHECKED} against its ${a('https://www.zendesk.com/pricing/', 'pricing page')} and ${a('https://support.zendesk.com/hc/en-us/articles/4408842821786-Adding-WhatsApp-channels-to-the-Agent-Workspace', 'WhatsApp channel guide')}. Prices are billed monthly; paying yearly costs less.` + disclaimer('Zendesk'),
  cta: ['Keep Zendesk or replace it?', 'Show us how you use it today. We’ll tell you which option makes sense.'],
};

const respond = {
  path: '/vs-respond-io', category: 'comparison', solution: 'vs_respond_io', crumbs: crumbs('Respond.io'),
  name: 'Support.Monster vs Respond.io',
  title: 'Respond.io Alternative: Support.Monster Compared',
  desc: 'Looking for a Respond.io alternative? Compare price, AI billing, integrations and setup, including when Respond.io is the better choice.',
  h1: 'Looking for a <span class="accent">Respond.io alternative?</span>',
  lead: 'Respond.io gives your team strong tools to build chat workflows. Support.Monster is for teams that would rather have engineers build and run them.',
  body: section('decide', 'Which one fits your team?', '', fit(
    ['Choose Support.Monster if', ['You want the AI built and tuned for you', 'You need Zendesk, Genesys or Dynamics 365 connected', 'You want to choose the AI model and pay for it directly']],
    ['Choose Respond.io if', ['Your team enjoys building workflows', 'You need channels such as Telegram, LINE or Viber', 'You want to start without outside help']],
  ))
  + section('compare', 'Feature comparison', '', table('compare', ['Topic', 'Support.Monster', 'Respond.io'], [
    ['Entry price', us.price, 'Starter $79 a month, 5 users'],
    ['Price with AI agents', 'Chatbots are included. AI model usage is separate', 'Growth $159 a month, 10 users'],
    ['Who builds and tunes it', us.who, 'Your team, or a partner'],
    ['AI billing', us.ai, 'Monthly AI credits, set by plan'],
    ['Salesforce', 'Connected by our engineers', 'On Advanced, $279 a month'],
    ['Zendesk, Genesys, Dynamics 365', 'Supported', 'Not listed in its integration guides. Developer API available'],
    ['WhatsApp calls', 'Yes, where Meta allows', 'Yes, where Meta allows'],
  ], 1)) + move,
  faq: [
    ['What is the main difference?', 'Respond.io is a platform your team configures. Support.Monster can add engineers who integrate, tune and maintain the AI for you.'],
    ['Is Support.Monster cheaper than Respond.io?', 'Its entry plan is: $50 a month against $79. With managed engineering, which starts at $450 a month, it costs more but includes the work.'],
    ['Can we move our WhatsApp number?', 'Support.Monster can be set up on an existing WhatsApp Business number. We plan the move with you, so customers keep the number they know.'],
    ['Do both support WhatsApp calling?', 'Yes. Meta decides which markets allow it, and that applies to both.'],
  ],
  sources: `Respond.io facts checked on ${CHECKED} against its ${a('https://respond.io/pricing', 'pricing page')} and ${a('https://respond.io/help/integrations', 'integration guides')}. Channel and calling details follow Support.Monster’s ${a('https://support.monster/vs-respond-io', 'October 2026 comparison')}. Prices are billed monthly; paying yearly costs less.` + disclaimer('Respond.io'),
  cta: ['Compare them on your own setup', 'Bring your current plan and workflows. We’ll show you what would change.'],
};

const wati = {
  path: '/vs-wati', category: 'comparison', solution: 'vs_wati', crumbs: crumbs('WATI'),
  name: 'Support.Monster vs WATI',
  title: 'WATI Alternative: Support.Monster Compared on Price and Setup',
  desc: 'Looking for a WATI alternative? Compare current prices, seats, integrations and AI setup, including when WATI is the better choice.',
  h1: 'Looking for a <span class="accent">WATI alternative?</span>',
  lead: 'WATI is a WhatsApp-first inbox your team sets up. Support.Monster suits teams that need deeper integrations or want the AI run for them.',
  body: section('decide', 'Which one fits your team?', '', fit(
    ['Choose Support.Monster if', ['You use Zendesk or Freshdesk', 'You need more than three people on an entry plan', 'You want engineers to build and tune the AI']],
    ['Choose WATI if', ['You’re a small team focused on WhatsApp', 'You sell on Shopify and want ready-made tools', 'You’re happy to set it up yourselves']],
  ))
  + section('compare', 'Feature comparison', '', table('compare', ['Topic', 'Support.Monster', 'WATI'], [
    ['Entry price', us.price, 'Growth $59 a month'],
    ['Team members at entry price', '5, then $10 each', '3, with no extra users'],
    ['Next plan up', 'Enterprise, priced to your volume', 'Pro $119 a month, 5 users, then $24 each'],
    ['AI agents', 'Unlimited chatbots. AI model usage is separate', '1 on Growth, 2 on Pro, with monthly AI credits on Pro'],
    ['Who builds and tunes it', us.who, 'Your team, or paid services'],
    ['Zendesk and Freshdesk', 'Connected by our engineers', 'No native integration. Zapier or Pabbly can link them'],
  ], 1)) + move,
  faq: [
    ['What is the main difference?', 'WATI is a self-serve WhatsApp inbox. Support.Monster can add engineers who connect your systems and keep the AI tuned.'],
    ['How much does WATI cost?', 'On 13 December 2026, WATI listed Growth at $59 a month and Pro at $119 a month, billed monthly. Template messages cost extra.'],
    ['Does WATI integrate with Zendesk?', 'WATI says it has no native Zendesk integration and suggests tools such as Zapier or Pabbly. Support.Monster’s engineers connect Zendesk directly.'],
    ['Can we keep our WhatsApp number?', 'Support.Monster can be set up on an existing WhatsApp Business number. We plan the move with you.'],
  ],
  sources: `WATI facts checked on ${CHECKED} against its ${a('https://www.wati.io/en/pricing/', 'pricing page')} and ${a('https://support.wati.io/en/articles/12381748-general-faqs-wati-integrations', 'integration FAQ')}. Prices are billed monthly; longer terms cost less.` + disclaimer('WATI'),
  cta: ['Compare them on your own setup', 'Bring your current plan and the tools you use. We’ll show you what would change.'],
};

const interakt = {
  path: '/vs-interakt', category: 'comparison', solution: 'vs_interakt', crumbs: crumbs('Interakt'),
  name: 'Support.Monster vs Interakt',
  title: 'Interakt Alternative: Support.Monster Compared',
  desc: 'Looking for an Interakt alternative? Compare current prices, channels, AI add-ons and setup, including when Interakt is the better choice.',
  h1: 'Looking for an <span class="accent">Interakt alternative?</span>',
  lead: 'Interakt is good value for small brands selling on WhatsApp and Instagram. Support.Monster suits teams with more channels, more systems or no time to build.',
  body: section('decide', 'Which one fits your team?', '', fit(
    ['Choose Support.Monster if', ['You also need email, web chat or phone support', 'You use Zendesk, Genesys or Dynamics 365', 'You want engineers to build and tune the AI']],
    ['Choose Interakt if', ['You’re a small brand on WhatsApp or Instagram', 'You need unlimited agents at a low price', 'You’re happy to set up campaigns yourselves']],
  ))
  + section('compare', 'Feature comparison', '', table('compare', ['Topic', 'Support.Monster', 'Interakt'], [
    ['Entry price', us.price, 'Starter $12 a month, one channel'],
    ['Plans with both channels', 'All channels on every plan', 'Growth $55 a month, Advanced $69 a month'],
    ['Team members', '5 on Standard, then $10 each', 'Unlimited agents'],
    ['AI agents', 'Unlimited chatbots. AI model usage is separate', 'Add-on at $74.99'],
    ['Channels', 'WhatsApp, Instagram, Facebook, email, web, app and phone', 'WhatsApp and Instagram, plus RCS on Enterprise'],
    ['Who builds and tunes it', us.who, 'Your team'],
    ['Zendesk, Genesys, Dynamics 365', 'Supported', 'Not listed in its integrations directory'],
  ], 1)) + move,
  faq: [
    ['What is the main difference?', 'Interakt is a self-serve tool for WhatsApp and Instagram. Support.Monster covers more channels and can add engineers who run the AI for you.'],
    ['How much does Interakt cost?', 'On 13 December 2026, Interakt listed Starter at $12, Growth at $55 and Advanced at $69 a month. Its AI agents add-on was $74.99. Prices may vary by region.'],
    ['Is Interakt cheaper?', 'Its Starter plan is. The gap changes once you add AI agents or need more channels, so compare the total for your setup.'],
    ['Can we keep our WhatsApp number?', 'Support.Monster can be set up on an existing WhatsApp Business number. We plan the move with you.'],
  ],
  sources: `Interakt facts checked on ${CHECKED} against its ${a('https://www.interakt.shop/pricing/', 'pricing page')} and ${a('https://www.interakt.shop/integrations/', 'integrations directory')}. Prices are billed monthly, shown in USD, and may vary by region.` + disclaimer('Interakt'),
  cta: ['Compare them on your own setup', 'Bring your current plan and the tools you use. We’ll show you what would change.'],
};

module.exports = [hub, zendesk, respond, wati, interakt];
