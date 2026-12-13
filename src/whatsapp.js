const { section, definition, steps, table, fit, links, note, demo } = require('./parts');

const chatbot = {
  path: '/whatsapp-chatbot', category: 'product', solution: 'whatsapp_chatbot', crumbs: [['WhatsApp chatbot']],
  name: 'WhatsApp AI chatbot for customer support',
  title: 'WhatsApp AI Chatbot for Customer Support | Support.Monster',
  desc: 'A WhatsApp AI agent that looks up orders, takes actions and hands over to your team. Build it yourself with no code, or have our engineers run it.',
  service: 'WhatsApp AI chatbot',
  h1: 'A WhatsApp AI agent that <span class="accent">gets things done</span>',
  lead: 'It answers in the customer’s language, checks your systems, takes action and hands over to your team. Build it yourself, or have our engineers do it.',
  aside: demo({
    text: 'I was charged twice for my order.',
    reply: 'I can see both payments. I’ve started a refund for the second one.',
    result: 'What the AI did', title: 'Duplicate charge, order 1180',
    rows: [['Payment record', 'Two charges found'], ['Refund', 'Started'], ['Ticket', 'Created for your team']],
  }),
  body: definition('what', 'What is a WhatsApp AI chatbot?', 'A WhatsApp AI chatbot answers customers automatically inside WhatsApp. A basic one follows a fixed menu. An AI agent understands free text and voice notes, looks up live data such as an order, and can take an action or bring in a person.')
  + section('compare', 'Menu bot or AI agent?', '', table('compare', ['What it does', 'AI agent', 'Menu bot'], [
    ['Understands', 'Free text and voice notes, in any language', 'Buttons and set keywords'],
    ['Uses your data', 'Looks up orders, customers and tickets', 'Usually shows fixed answers'],
    ['Takes action', 'Creates tickets, triggers refunds, updates records', 'Collects details for a person'],
    ['When it is stuck', 'Hands over with the full conversation', 'Often repeats the menu'],
  ], 1))
  + section('build', 'Build it yourself, or have us run it', 'The no-code builder is included in every plan, with unlimited chatbots and knowledge sources.', fit(
    ['Let our engineers run it if', ['The answers depend on your own systems', 'You need more than one language', 'Nobody has time to review conversations']],
    ['Use the no-code builder if', ['Your questions are simple and repeat often', 'Someone on your team enjoys building flows', 'You want to start small and test']],
  ) + '\n' + note('Managed service starts at $450 a month. <a href="{{/pricing#tiers}}" data-track="pricing_click" data-cta="chatbot">Compare the tiers</a>.'))
  + section('uses', 'What teams use it for', '', links([
    ['/retail', 'Orders and returns', 'Status, refunds and follow-ups for retail.'],
    ['/healthcare', 'Bookings', 'Questions, intake details and reminders for clinics.'],
    ['/financial-services', 'Applications', 'Product questions and routing for lenders.'],
  ])),
  faq: [
    ['Do we need a WhatsApp Business API account?', 'No. We handle the application, verification and setup as part of onboarding. We can also use your existing WhatsApp Business number.'],
    ['Can the chatbot answer voice notes?', 'Yes. Voice notes are transcribed, translated and answered in the customer’s own language.'],
    ['How many chatbots are included?', 'Unlimited chatbots and knowledge sources are included in every plan.'],
    ['Can it connect to our helpdesk?', 'Yes. Our engineers connect systems including Zendesk, Salesforce, HubSpot, Freshdesk and Zoho.'],
    ['How much does it cost?', 'The Standard plan is $50 a month with 25,000 messages, plus $100 one-time onboarding. AI model usage and Meta’s WhatsApp charges are separate.'],
  ],
  cta: ['See it answer your customers’ questions', 'Bring five real questions from your inbox. We’ll show you how the AI would handle them.'],
};

const marketing = {
  path: '/whatsapp-marketing', category: 'product', solution: 'whatsapp_marketing', crumbs: [['WhatsApp marketing']],
  name: 'WhatsApp marketing with AI follow-up',
  title: 'WhatsApp Marketing Platform with AI Follow-Up | Support.Monster',
  desc: 'Turn ad clicks into WhatsApp chats, send opt-in campaigns and let AI answer every reply. $50 a month with 25,000 messages included.',
  service: 'WhatsApp marketing platform',
  h1: 'WhatsApp campaigns that <span class="accent">answer back</span>',
  lead: 'Send opt-in campaigns and bring in leads from your ads. When customers reply, the AI answers, qualifies them and passes good leads to sales.',
  body: definition('what', 'What is WhatsApp marketing?', 'WhatsApp marketing means reaching customers who have opted in through the WhatsApp Business API. It includes broadcast campaigns, ads that open a chat, order updates and automatic follow-ups. Customers can reply in the same thread, so a campaign can turn into a conversation.')
  + section('flow', 'From ad click to sale', '', steps([
    ['Capture', 'Click-to-WhatsApp ads open a live chat, with the campaign source recorded.'],
    ['Qualify', 'The AI asks the questions your sales team would, then routes the lead.'],
    ['Follow up', 'Messages respond to behaviour, such as an abandoned cart or an upcoming renewal.'],
    ['Measure', 'See deliveries, reads and replies, with the ad source carried through to the deal.'],
  ]))
  + section('rules', 'What Meta requires', 'We handle the paperwork, but these rules apply to every WhatsApp provider.', table('rules', ['Rule', 'What it means', 'What we do'], [
    ['Opt-in', 'Customers must agree before you send marketing messages', 'Record opt-in for each contact'],
    ['Template approval', 'Meta reviews each marketing template', 'Submit and manage templates for you'],
    ['Opt-out', 'People who leave must stay out', 'Remove them from future campaigns automatically'],
    ['Message charges', 'Rates vary by country and message type', 'Pass them through with no markup'],
  ])),
  faq: [
    ['Do customers need to opt in?', 'Yes. Meta requires opt-in before you send marketing templates. Support.Monster stores it against each contact and honours opt-outs automatically.'],
    ['How much does WhatsApp marketing cost?', 'The Standard plan is $50 a month, or $40 a month billed yearly, with 25,000 messages included. Meta’s own message charges are separate and vary by country.'],
    ['How long does it take to launch a campaign?', 'Support.Monster says most teams send a first campaign within days. Number verification and template approval by Meta affect the timing.'],
    ['Can we send campaigns in more than one language?', 'Yes. Templates can be approved for each language, and the AI replies in the language the customer uses.'],
  ],
  cta: ['Plan your first campaign', 'Tell us your market, audience size and offer. We’ll map the campaign, the follow-up and the likely costs.'],
};

const calling = {
  path: '/whatsapp-calling', category: 'product', solution: 'whatsapp_calling', crumbs: [['WhatsApp calling']],
  name: 'WhatsApp Business calling with an AI voice agent',
  title: 'WhatsApp Business Calling API with AI Voice | Support.Monster',
  desc: 'Let customers call your WhatsApp number. An AI voice agent answers after hours and hands over to your team, with calls logged in your CRM.',
  service: 'WhatsApp Business calling',
  h1: 'Let customers call you <span class="accent">on WhatsApp</span>',
  lead: 'Messages and calls share one number and one thread. The AI can answer when nobody is on shift, and your team can take over mid-call.',
  aside: demo({
    who: 'Incoming WhatsApp call, 11:40 pm',
    text: '“My card was declined and I’m at the hotel now.”',
    result: 'After the call', title: 'Urgent: payment declined',
    rows: [['Answered by', 'AI voice agent'], ['Transcript', 'Saved to the CRM'], ['Handoff', 'On-call agent joined']],
  }),
  body: definition('what', 'What is the WhatsApp Business Calling API?', 'The WhatsApp Business Calling API is Meta’s official way for businesses to make and receive voice calls inside WhatsApp. Customers tap the call icon in the chat they already use. There is no separate phone line, and incoming calls carry no carrier charge.')
  + section('compare', 'WhatsApp calling or a phone line?', 'Many teams keep both. These are the practical differences.', table('compare', ['Topic', 'WhatsApp calling', 'Regular phone line'], [
    ['What the customer sees', 'Your verified business name', 'A phone number'],
    ['Conversation history', 'In the same thread as the messages', 'Separate from chat'],
    ['Incoming call cost', 'No carrier charge', 'Depends on your carrier'],
    ['Calling customers', 'Only with their permission', 'Depends on local rules'],
    ['Availability', 'Depends on Meta’s rules for each market', 'Widely available'],
  ], 1))
  + section('zendesk', 'Using WhatsApp inside Zendesk?', 'Zendesk’s guide says a number added for WhatsApp messaging can no longer receive WhatsApp calls. Support.Monster can run calls and messages on one number and still log tickets in Zendesk.', note('<a href="{{/integrations/zendesk}}">See how it works with Zendesk</a>')),
  faq: [
    ['Can we use our existing WhatsApp Business number?', 'Yes. Voice runs on the same verified number your customers already message.'],
    ['Can the AI answer calls after hours?', 'Yes. The AI voice agent covers the hours when nobody is on shift, and an agent can take over with the full history in view.'],
    ['Do calls connect to our CRM?', 'Yes. Our engineers send calls, recordings and outcomes to Salesforce, Zendesk, Genesys or the system you use.'],
    ['Is WhatsApp calling available everywhere?', 'No. Meta decides which markets allow inbound and outbound calls. We confirm yours in the review.'],
  ],
  cta: ['Check calling on your number', 'We’ll confirm whether your market is supported and what the AI should do when nobody is on shift.'],
};

module.exports = [chatbot, marketing, calling];
