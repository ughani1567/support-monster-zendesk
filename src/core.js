const { section, definition, steps, table, fit, groups, links, note, demo } = require('./parts');

const LIVE = 'https://support.monster';

const home = {
  path: '/', category: 'home', solution: 'all',
  name: 'AI customer support, run by our engineers',
  title: 'Managed AI Customer Support, Run by Engineers | Support.Monster',
  desc: 'Our engineers integrate, tune and maintain AI customer support on WhatsApp, voice, your app and your phone lines, connected to the systems you already run.',
  service: 'Managed AI customer support',
  h1: 'AI customer support, <span class="accent">run by our engineers</span>',
  lead: 'We connect the AI to your systems, train it on your ticket history and keep tuning it. It works on WhatsApp, voice, your app and your existing phone lines.',
  aside: demo({
    text: 'Hi, can I change the delivery address on my order?',
    reply: 'Yes, it hasn’t shipped yet. What’s the new address?',
    result: 'What the AI did', title: 'Address updated, order 2207',
    rows: [['Order system', 'Status checked'], ['CRM', 'Record updated'], ['Your team', 'Can step in at any time']],
  }),
  body: `
  <div class="wrap">
    <ul class="proof">
      <li><img src="{{/assets/meta-partner.webp}}" alt="Meta Business Partner" width="118" height="40"></li>
      <li><strong>No markup</strong> on Meta’s WhatsApp charges</li>
      <li><strong>AI usage billed to you directly</strong>, on the model you choose</li>
      <li><strong>Live in a couple of weeks</strong> for most teams</li>
    </ul>
  </div>
` + definition('what', 'What is managed AI customer support?', 'Managed AI customer support means an outside engineering team runs the AI that answers your customers. Support.Monster’s engineers connect it to your systems, train it on your past tickets, report on quality and keep it working. Your own agents can take over any conversation.')
  + section('solutions', 'Four ways to run it', 'Start from where your customers already reach you.', links([
    ['/solutions#channels', 'Channels', 'AI on WhatsApp, with email, Instagram and Facebook in the same inbox.'],
    ['/solutions#embed', 'Embed', 'Your own branded chat and calling, in your app and on your site.'],
    ['/solutions#line', 'Line', 'Keep your call centre and add transcription, QA and an AI voice agent.'],
    ['/solutions#dispatch', 'Dispatch', 'Extra human agents when you need them, not just software.'],
  ]))
  + section('work', 'What our engineers do', '', steps([
    ['Integrate', 'Connect your CRM, order systems and internal tools, so the AI can see what it needs to.'],
    ['Train and tune', 'Build agents on your own ticket history and in your customers’ languages.'],
    ['Report', 'Track QA scores, transcription accuracy, deflection and handling time.'],
    ['Maintain', 'Handle model changes, token costs and change requests after launch.'],
  ]) + '\n' + note('<a href="{{/engineering}}">See how the engineering model works</a>'))
  + section('systems', 'Works with the systems you have', 'Salesforce, Zendesk, HubSpot, Freshdesk, Zoho, Genesys, Microsoft Dynamics 365, Shopify, and databases including BigQuery and AWS.', `
    <a class="featured" href="{{/integrations/zendesk}}" data-track="integration_select" data-cta="home_zendesk">
      <h3>Already on Zendesk?</h3>
      <p>Keep it for ticketing and add AI on WhatsApp, voice notes and calls.</p>
      <span class="more">Read the Zendesk guide</span>
    </a>
` + note('<a href="{{/integrations}}">See all integrations</a>'))
  + section('industries', 'Built around your industry', '', links([
    ['/financial-services', 'Financial services', 'Applications, servicing and an audit trail.'],
    ['/healthcare', 'Healthcare', 'Questions, bookings and appointment reminders.'],
    ['/retail', 'Retail', 'Orders, returns and repeat purchases.'],
    ['/travel', 'Travel', 'Enquiries, itineraries and in-trip support.'],
  ])),
  faq: [
    ['Do I need my own WhatsApp Business API account?', 'No. We handle the application, verification and setup. If you already have a WhatsApp Business number, we can set the AI up on it, so customers keep the number they know.'],
    ['Can a human agent take over from the AI?', 'Yes. Your agents can step in mid-chat with the full context, so the customer does not have to start over.'],
    ['What languages does it support?', 'Any language your customers speak, including voice notes. Messages are transcribed, translated and answered in the customer’s own language.'],
    ['Who pays for AI usage?', 'You choose the AI model and are billed for its usage directly. Our engineers manage the token costs and performance.'],
    ['How long does setup take?', 'Most businesses are live within a couple of weeks. It depends on WhatsApp verification and how many systems we connect.'],
  ],
  cta: ['See what it would look like on your stack', 'Book a 30-minute review. We go through your channels, volumes and systems, then scope the deployment.'],
};

const engineering = {
  path: '/engineering', category: 'product', solution: 'engineering', crumbs: [['Engineering']],
  name: 'Support AI engineers who stay after launch',
  title: 'Embedded AI Support Engineers | Support.Monster',
  desc: 'A dedicated or fractional engineer who integrates, trains, measures and maintains the AI behind your customer support, long after launch.',
  service: 'Embedded AI support engineering',
  h1: 'AI support engineers <span class="accent">who stay after launch</span>',
  lead: 'Most AI support projects stall after the demo. The tool is bought, the integration never quite finishes, and nobody owns the tuning. Our engineers own it.',
  body: section('does', 'What you get from the team', 'The work continues after the AI goes live.', table('does', ['Stage', 'What our engineers do', 'What you see'], [
    ['Integrate', 'Connect your CRM, order systems and internal tools', 'An AI that can look things up, not just chat'],
    ['Train', 'Build agents on your own ticket history and languages', 'Answers that sound like your team'],
    ['Report', 'Score quality, transcription accuracy, deflection and handling time', 'Reports built around your own questions'],
    ['Maintain', 'Handle model changes, token costs and performance', 'Changes absorbed on retainer, not quoted as projects'],
  ]))
  + section('model', 'Dedicated or fractional?', 'Every engagement starts with an implementation sprint. After that, you choose how much engineering time you need.', fit(
    ['A dedicated engineer fits if', ['AI handles a large share of your support', 'Several systems change often', 'You want one person embedded with your team']],
    ['A fractional share fits if', ['You have one or two main channels', 'Your systems are fairly stable', 'You need steady tuning, not full-time work']],
  ))
  + section('control', 'What stays in your hands', '', groups([
    ['Your choices', [['AI model', 'Claude, ChatGPT, Gemini, Grok, DeepSeek and others'], ['AI bill', 'Paid by you directly'], ['Infrastructure', 'Set up to your requirements']]],
    ['Your systems', [['Helpdesk and CRM', 'You keep what you have'], ['Open source', 'We’ll build with it to avoid lock-in'], ['Conversations', 'Your agents can always step in']]],
  ])),
  faq: [
    ['What does a Support.Monster engineer do?', 'They connect the AI to your systems, train it on your ticket history, report on quality and keep it running as models, products and policies change.'],
    ['Do we need our own AI team?', 'No. Our engineers build and maintain it. You need someone who knows your support process and can approve what the AI is allowed to do.'],
    ['How are change requests handled?', 'They are absorbed on retainer instead of being quoted as separate projects. The hours included depend on your managed service tier.'],
    ['Can you work with open-source software?', 'Yes. If you want open-source tools, our engineers will help you build with them.'],
  ],
  cta: ['Work out how much engineering you need', 'Bring your channels, volumes and systems. We’ll tell you whether dedicated or fractional makes sense.'],
};

const solutions = {
  path: '/solutions', category: 'product', solution: 'solutions', crumbs: [['Solutions']],
  name: 'Four ways to run AI customer support',
  title: 'AI Customer Support Solutions by Channel | Support.Monster',
  desc: 'Run AI support on WhatsApp, inside your own app, on your existing phone lines, or with extra human agents on demand. Compare the four options.',
  service: 'AI customer support solutions',
  h1: 'Four ways to run AI support, <span class="accent">wherever customers reach you</span>',
  lead: 'Our engineers can work on the stack you already have, or deploy ours. You can start with one option and add others later.',
  body: section('which', 'Which one fits?', '', table('which', ['Option', 'Best if', 'What we set up'], [
    ['Channels', 'Your customers are on WhatsApp and social apps', 'WhatsApp messages, calls and voice notes, with email, Instagram and Facebook in one inbox'],
    ['Embed', 'You can’t or won’t move support to WhatsApp', 'Branded chat and calling in your app and website, through an SDK or web widget'],
    ['Line', 'You want to keep your call centre and telephony', 'Transcription, QA scoring, reporting and a voice agent for hours when nobody is on shift'],
    ['Dispatch', 'You need people, not only software', 'Crowd-sourced agents on demand, with local 021 or international numbers'],
  ]))
  + section('channels', 'Channels: support where customers already are', 'One AI agent answers on WhatsApp, Instagram, Facebook, email, your website and your Google Business profile. Everything lands in one inbox, so your team sees one conversation per customer.', note('Go deeper: <a href="{{/whatsapp-chatbot}}">WhatsApp chatbot</a>, <a href="{{/whatsapp-calling}}">WhatsApp calling</a> and <a href="{{/whatsapp-marketing}}">WhatsApp marketing</a>.'))
  + section('embed', 'Embed: your own app, your own brand', 'Banks, telcos and regulated operators often need to keep conversations on their own channels. Embed puts the same AI, and the same engineers, behind chat and calling that carry your brand.', '')
  + section('line', 'Line: keep your phone system', 'Your numbers and call centre stay as they are. We add transcription and QA scoring to your calls, and an AI voice agent that answers when nobody is on shift.', '')
  + section('dispatch', 'Dispatch: people on demand', 'When volume spikes or a conversation needs a person, Dispatch adds human agents without permanent hiring.', ''),
  faq: [
    ['Can we combine more than one option?', 'Yes. For example, you can run AI on WhatsApp and add after-hours voice cover to your existing phone lines.'],
    ['Do we have to move to WhatsApp?', 'No. Embed and Line are designed for businesses that want to keep their own app, website or phone system.'],
    ['Does the same AI work on every channel?', 'Yes. The same AI layer answers across channels, and your agents can step in on any of them.'],
    ['Can you use the tools we already have?', 'Yes. Our engineers can work on your current stack or deploy ours.'],
  ],
  cta: ['Not sure which option fits?', 'Tell us where customers reach you today. We’ll recommend a starting point in 30 minutes.'],
};

const how = {
  path: '/how-it-works', category: 'product', solution: 'how_it_works', crumbs: [['How it works']],
  name: 'How a Support.Monster deployment works',
  title: 'How AI Support Deployment Works, Step by Step | Support.Monster',
  desc: 'From a 30-minute review to a live AI support agent: what our engineers do, what we need from you, and how a conversation is handled.',
  service: 'AI support deployment',
  h1: 'From first call to a <span class="accent">live AI support agent</span>',
  lead: 'Our engineers do the building while your team keeps answering customers. Most teams are live within a couple of weeks.',
  body: section('deploy', 'The four steps to launch', '', steps([
    ['Scope', 'A 30-minute review of your channels, volumes and the systems your support depends on.'],
    ['Connect', 'We set up and verify WhatsApp Business API access, then connect your channels, CRM or helpdesk.'],
    ['Train', 'We build agents on your own ticket history and tune them in your customers’ languages.'],
    ['Go live', 'We launch, review the conversations with you and keep improving the AI.'],
  ]) + '\n' + note(`Prefer to watch? <a href="${LIVE}/#how-it-works">See the full product demo on support.monster</a>.`))
  + section('needs', 'What we need from you', 'A little preparation keeps the timeline short.', table('needs', ['Item', 'Why it matters'], [
    ['Access to your systems', 'So the AI can look up orders, customers or tickets'],
    ['Past tickets or chat history', 'So answers match how your team really replies'],
    ['Rules for the AI', 'What it may do alone, and what needs a person’s approval'],
    ['One decision maker', 'To approve answers and test before launch'],
  ]))
  + section('conversation', 'What happens in a conversation', '', steps([
    ['A customer gets in touch', 'By message, voice note or call, in their own language.'],
    ['The AI finds the answer', 'It reads the order, customer record or ticket it needs.'],
    ['It acts', 'It replies and can create a ticket, trigger a refund or update a record.'],
    ['A person steps in', 'When needed, your agent joins with the whole conversation in view.'],
  ])),
  faq: [
    ['How long does it take to go live?', 'Most businesses are live within a couple of weeks. WhatsApp verification and the number of systems to connect make the biggest difference.'],
    ['Will our support stop during the switch?', 'Your team keeps answering customers while our engineers build and test.'],
    ['Can we use our existing WhatsApp number?', 'Yes. We can set the AI up on your existing WhatsApp Business number.'],
    ['What happens after launch?', 'Our engineers review conversations, tune the AI and handle model changes. How many hours are included depends on your plan.'],
  ],
  cta: ['Start with step one', 'The 30-minute review covers your channels, volumes and systems. You’ll leave with a scope.'],
};

const price = (name, p, min) => ({ '@type': 'Offer', name, url: LIVE + '/pricing', priceSpecification: { '@type': 'UnitPriceSpecification', [min ? 'minPrice' : 'price']: p, priceCurrency: 'USD', unitText: 'MONTH' } });

const pricing = {
  path: '/pricing', category: 'pricing', solution: 'pricing', crumbs: [['Pricing']],
  name: 'Support.Monster pricing',
  title: 'AI Customer Support Pricing: From $50 a Month | Support.Monster',
  desc: 'Standard is $50 a month with 25,000 messages. Add managed engineering from $450 a month. Estimate your monthly cost and see who bills you for what.',
  service: 'Support.Monster plans',
  offers: [price('Standard', '50'), price('Managed service: Start', '450'), price('Managed service: Growth', '1040'), price('Managed service: Business', '1875')],
  h1: 'One plan at $50 a month, <span class="accent">plus the help you need</span>',
  lead: 'Every channel and unlimited chatbots are included. Pay more only when your messages grow, or when you want our engineers to run it for you.',
  body: `
  <section class="wrap sec" aria-labelledby="estimate">
    <h2 id="estimate">Estimate your monthly cost</h2>
    <form class="calc" id="calc">
      <div class="calc-in">
        <label>Messages a month
          <select name="messages">${[25, 35, 45, 55, 75, 95, 125, 155, 195].map((k) => `<option value="${k * 1000}">${k},000${k === 25 ? ' (included)' : ''}</option>`).join('')}</select></label>
        <label>Team members
          <input name="seats" type="number" min="1" max="200" value="5" inputmode="numeric"></label>
        <label>Workspaces
          <input name="workspaces" type="number" min="1" max="50" value="2" inputmode="numeric"></label>
        <label>Managed service
          <select name="managed"><option value="0">None: we run it ourselves</option><option value="450">Start: up to 2 hours a month</option><option value="1040">Growth: up to 10 hours a month</option><option value="1875">Business: up to 20 hours a month</option></select></label>
      </div>
      <div class="calc-out">
        <p>Estimated monthly total</p>
        <output id="calc-total" for="calc">$50</output>
        <p id="calc-detail">Standard plan $50.</p>
        <p>Standard also has a one-time $100 onboarding fee. AI model usage and Meta’s WhatsApp charges are billed separately. Taxes not included.</p>
      </div>
    </form>
  </section>
` + section('plans', 'Standard and Enterprise', 'Paying yearly takes 20% off the Standard plan price, which makes it $40 a month.', table('plans', ['What’s included', 'Standard, $50 a month', 'Enterprise, custom price'], [
    ['Messages', '25,000 a month. Extra: $25 per 10,000', '200,000 or more a month'],
    ['Team members', '5. Extra: $10 a month each', 'Unlimited'],
    ['Workspaces', '2. Extra: $25 a month each', 'Unlimited'],
    ['Channels and chatbots', 'All channels, unlimited chatbots', 'All channels, unlimited chatbots'],
    ['Integrations', 'Standard integrations', 'Standard and custom integrations'],
    ['Onboarding', '$100 one-time', 'Included'],
    ['Support', 'Replies within 12 hours', 'Prioritised, with a custom SLA'],
  ]))
  + section('tiers', 'Managed service tiers', 'Our specialists build, tune and report on your chatbots. Each tier sets the most time we spend on your account in a month.', table('tiers', ['Tier', 'Specialist time', 'Best for', 'Reporting'], [
    ['Start, $450 a month', 'Up to 2 hours', 'Small changes to your main chatbot', 'Monthly report'],
    ['Growth, $1,040 a month', 'Up to 10 hours', 'New flows, campaigns and steady tuning', 'Every two weeks, plus a monthly call'],
    ['Business, $1,875 a month', 'Up to 20 hours', 'Continuous work and larger builds', 'Weekly, plus a strategy call'],
    ['Enterprise, custom price', 'Dedicated hours', 'Full account and custom integrations', 'Built around your team'],
  ])),
  faqTitle: 'Pricing questions',
  faq: [
    ['What counts as a message?', 'Every message sent or received on any channel. Inbound WhatsApp calls and customer-initiated conversations are free.'],
    ['What happens if we go over our messages?', 'Nothing stops. Extra messages are $25 per 10,000, with no cap.'],
    ['What does Meta charge for WhatsApp?', 'Meta sets its own rates, which vary by country and conversation type. Support.Monster passes them through with no markup.'],
    ['What is the difference between a plan and a managed service?', 'A plan gives you the platform and your team runs it. A managed service adds our specialists, who build, tune and report for you each month.'],
    ['Is the onboarding fee charged every month?', 'No. It is a one-time $100 on Standard and is included on Enterprise.'],
  ],
  sources: 'Prices are in USD and were checked against <a href="https://support.monster/pricing">support.monster/pricing</a> on <time datetime="2026-12-13">13 December 2026</time>. The official page applies if they differ.',
  cta: ['Get an exact figure', 'We’ll size your volumes with you and tell you what it costs, including AI usage and Meta’s charges.'],
};

module.exports = [home, engineering, solutions, how, pricing];
