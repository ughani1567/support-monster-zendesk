const { section, steps, table, groups, note, demo } = require('./parts');

const finance = {
  path: '/financial-services', category: 'industry', solution: 'financial_services', crumbs: [['Financial services']],
  name: 'AI customer support for banks, lenders and insurers',
  title: 'AI Customer Support for Financial Services | Support.Monster',
  desc: 'AI support for banks, lenders and insurers: answer applicants, route applications and keep a searchable record, connected to your core system.',
  service: 'AI customer support for financial services',
  h1: 'AI support for banks and lenders, <span class="accent">with a record of every conversation</span>',
  lead: 'Applicants get answers at any hour, applications reach the right desk, and every conversation is logged for review.',
  body: section('journey', 'From enquiry to long-term customer', 'One thread from start to finish, so customers don’t repeat themselves.', steps([
    ['Answer', 'The AI answers product questions from WhatsApp, social, your website and branch QR codes.'],
    ['Route', 'It collects basic details and sends the application to the right adviser, branch or desk.'],
    ['Stay in touch', 'Customers get renewal, repayment and statement reminders where they’ll read them.'],
  ]))
  + section('control', 'Who decides what', 'The AI handles information. Your team keeps the decisions.', table('control', ['Request', 'AI handles', 'Your team handles'], [
    ['Product question', 'Explains published terms and requirements', 'Advice on an individual’s situation'],
    ['Application', 'Collects details and checks they’re complete', 'Approval and credit decisions'],
    ['Dispute or complaint', 'Logs it and shares the history', 'Investigation and outcome'],
    ['Account change', 'Guides the customer to the right step', 'Identity checks and sign-off'],
  ]) + '\n' + note('This is a suggested starting point. Your compliance team sets the final rules.'))
  + section('review', 'What your compliance team will ask', '', groups([
    ['Records', [['Conversations', 'Logged and searchable'], ['Access', 'Restricted to approved staff'], ['Disputes', 'Settled from one record']]],
    ['Deployment', [['Core banking and CRM', 'Connected by our engineers'], ['Own-channel option', 'Chat and calls inside your app'], ['Infrastructure', 'Set up to your requirements']]],
  ]) + '\n' + note('Can’t use WhatsApp for customer data? <a href="{{/solutions#embed}}">See the Embed option</a>.')),
  faq: [
    ['Can it connect to our core banking system?', 'Yes. Our engineers connect your core banking system and CRM. The exact access is agreed with your team first.'],
    ['Is there an audit trail?', 'Yes. Conversations are logged, searchable and access-controlled, so reviews and disputes can use one record.'],
    ['Does the AI make lending decisions?', 'It shouldn’t. We recommend using it to answer questions, collect details and route applications, while your team makes the decisions.'],
    ['Can we keep conversations in our own app?', 'Yes. The Embed option runs branded chat and calling inside your app or website.'],
  ],
  cta: ['Bring your compliance questions', 'We’ll go through your channels, core system and record-keeping needs in 30 minutes.'],
};

const health = {
  path: '/healthcare', category: 'industry', solution: 'healthcare', crumbs: [['Healthcare']],
  name: 'AI patient support for clinics',
  title: 'AI Patient Support and Booking for Clinics | Support.Monster',
  desc: 'AI support for clinics: answer common questions, collect intake details, send booking links and remind patients, with clinical questions going to your staff.',
  service: 'AI customer support for healthcare',
  h1: 'Answer patients faster, <span class="accent">without adding to the front desk</span>',
  lead: 'The AI handles bookings, opening hours and reminders at any hour and in any language. Clinical questions go to your staff.',
  aside: demo({
    text: 'Can I see a dermatologist this week? I prefer evenings.',
    reply: 'Yes. Here’s a link to this week’s evening times. Have you visited us before?',
    result: 'Ready for the front desk', title: 'New dermatology enquiry',
    rows: [['Preference', 'Evening, this week'], ['Booking link', 'Sent'], ['Intake details', 'Being collected']],
  }),
  body: section('journey', 'From first question to next visit', '', steps([
    ['Answer', 'Common questions about services, locations, hours and preparation.'],
    ['Book', 'Collect intake details, then send a booking link for the right clinic or specialist.'],
    ['Remind', 'Send appointment reminders, check-ins and rebooking prompts.'],
  ]))
  + section('control', 'Where the AI stops', 'Safe handoff matters more than automation in healthcare.', table('control', ['Message', 'AI handles', 'Goes to your staff'], [
    ['Opening hours, location, preparation', 'Answers directly', 'Only if the patient asks'],
    ['Appointment request', 'Collects details and sends a link', 'Complex or multi-step bookings'],
    ['Symptoms or medication', 'Does not advise', 'Always'],
    ['Possible emergency', 'Tells the patient to contact emergency services', 'Always, straight away'],
  ]) + '\n' + note('This is a suggested starting point. Your clinical lead sets the final rules.')),
  faq: [
    ['Does the AI give medical advice?', 'It shouldn’t. We recommend limiting it to administrative questions and bookings, and sending anything clinical to your staff.'],
    ['Can it connect to our records or scheduling system?', 'Yes. Our engineers connect your records and scheduling systems. The exact access is agreed with you first.'],
    ['How is patient data protected?', 'Conversations are access-controlled with an audit trail, configured to the patient-data rules you operate under. Confirm the requirements for your country in the review.'],
    ['Can patients use voice notes?', 'Yes. Voice notes are transcribed, translated and answered in the patient’s own language.'],
  ],
  cta: ['See how it would handle your front desk', 'Bring your ten most common patient questions. We’ll show which ones the AI can take.'],
};

const retail = {
  path: '/retail', category: 'industry', solution: 'retail', crumbs: [['Retail']],
  name: 'AI customer support for retail and e-commerce',
  title: 'AI Customer Support for Retail and E-commerce | Support.Monster',
  desc: 'AI support for retailers: answer “where is my order?”, handle returns and recover carts on WhatsApp, connected to Shopify and your delivery systems.',
  service: 'AI customer support for retail',
  h1: '“Where is my order?” <span class="accent">Answered in seconds, not hours</span>',
  lead: 'The AI reads your store and delivery data, so customers get real order updates on WhatsApp, Instagram or your website.',
  aside: demo({
    text: 'Where is my order? It was due yesterday.',
    reply: 'Sorry about that. It’s with the courier and is now due today by 6 pm.',
    result: 'What the AI did', title: 'Late order 3094',
    rows: [['Shopify', 'Order found'], ['Courier', 'New delivery time'], ['Follow-up', 'Set for this evening']],
  }),
  body: section('requests', 'What it handles', '', table('requests', ['Customer asks', 'AI uses', 'AI can do'], [
    ['Where is my order?', 'Store and delivery data', 'Give the status and the new date'],
    ['Can I return this?', 'Your returns policy and the order', 'Start the return, or ask for approval'],
    ['Is this in stock?', 'Stock by product and location', 'Suggest the item or an alternative'],
    ['An abandoned cart', 'Cart contents', 'Follow up with customers who opted in'],
  ]))
  + section('journey', 'One thread from first message to repeat purchase', '', steps([
    ['Capture', 'Leads arrive from ads, your website and in-store QR codes.'],
    ['Convert', 'The AI answers, recommends products and sends payment links.'],
    ['Keep', 'Restock alerts and offers go to customers who want them.'],
  ]))
  + section('peak', 'Ready for peak season', 'Our engineers connect your store, ERP and delivery systems, and keep them working through catalogue changes and busy periods. If volume passes your plan, support doesn’t stop: extra messages are $25 per 10,000.', note('Running campaigns too? <a href="{{/whatsapp-marketing}}">See WhatsApp marketing</a>.')),
  faq: [
    ['Does it integrate with Shopify?', 'Yes. Our engineers connect Shopify and your other order systems, so order status, stock and delivery details are available in the conversation.'],
    ['Can the AI issue refunds?', 'It can trigger refunds if you allow it. Many teams set a limit and require approval above it.'],
    ['Can it handle Instagram and Facebook messages?', 'Yes. WhatsApp, Instagram, Facebook and web chat land in one inbox.'],
    ['What happens during sales and peak periods?', 'Nothing stops if you go over your plan. Extra messages are billed at $25 per 10,000.'],
  ],
  cta: ['Test it on your own order questions', 'Tell us your store platform and courier. We’ll map what the AI can answer from day one.'],
};

const travel = {
  path: '/travel', category: 'industry', solution: 'travel', crumbs: [['Travel']],
  name: 'AI customer support for travel and hospitality',
  title: 'AI Customer Support for Travel and Hospitality | Support.Monster',
  desc: 'AI support for travel teams: answer package and visa questions overnight, send itineraries and hand complex trips to a consultant.',
  service: 'AI customer support for travel',
  h1: 'Support travellers <span class="accent">in every time zone</span>',
  lead: 'The AI answers overnight, keeps the whole trip in one thread and hands complex questions to the consultant who’s online.',
  aside: demo({
    who: 'Traveller on WhatsApp, 2:15 am',
    text: 'My flight was cancelled. Can you move my hotel booking?',
    reply: 'I’m sorry to hear that. I’ve found your booking and I’m bringing in a consultant.',
    result: 'Passed to your team', title: 'Urgent: cancelled flight',
    rows: [['Booking', 'Found'], ['Request', 'Move hotel dates'], ['Consultant', 'Joins with full context']],
  }),
  body: section('journey', 'One thread for the whole trip', '', steps([
    ['Before booking', 'Answers on packages, prices and visa requirements, using information you approve.'],
    ['Booking', 'Quotes, itineraries and payment links in the same chat.'],
    ['During the trip', 'Reminders and help, with urgent problems sent to a person.'],
  ]))
  + section('control', 'AI or consultant?', '', table('control', ['Question', 'AI handles', 'Consultant handles'], [
    ['Package details and prices', 'Answers from your current data', 'Custom packages'],
    ['Visa requirements', 'Shares your approved guidance and where to confirm it', 'Individual cases'],
    ['Itinerary or payment link', 'Sends it in the chat', 'Changes to complex trips'],
    ['Cancelled flight or emergency', 'Gathers details and alerts the team', 'Takes over straight away'],
  ]) + '\n' + note('This is a suggested starting point. We agree the rules with you.')),
  faq: [
    ['Can it connect to our booking engine?', 'Yes. Our engineers connect your booking engine and CRM. The exact access is agreed with you first.'],
    ['Can the AI answer visa questions?', 'Yes, using guidance you approve. Requirements change, so it should also point travellers to the official source.'],
    ['Does it work in several languages?', 'Yes. It replies in the traveller’s own language, including to voice notes.'],
    ['What happens if a traveller needs a person at night?', 'The AI gathers the details and hands over to the consultant who is online. We set the on-call rules with you.'],
  ],
  cta: ['Cover the hours your team can’t', 'Tell us when enquiries arrive and where your travellers are. We’ll scope overnight cover.'],
};

module.exports = [finance, health, retail, travel];
