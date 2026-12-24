/* ==========================================================================
   NEXVEDA — SERVICES CONTENT (single source of truth)
   Used by scripts/build-services.js to generate:
     - the Services section on the home page (index.html)
     - one detail page per service at /services/<slug>/
   Edit text here, then run:  node scripts/build-services.js
   ========================================================================== */

const WHATSAPP = '919824999054';

const services = [
  {
    slug: 'websites',
    num: '01',
    icon: 'globe',
    visual: 'browser',
    name: 'Websites & Landing Pages',
    short: 'Business sites, landing pages, redesigns',
    headline: 'A fast website that gets you more enquiries.',
    description:
      'We design your site from scratch for your business. It loads quickly on phones, shows up properly on Google, and your team can change text and photos without calling us every time.',
    seoTitle: 'Website & Landing Page Development in Surat | Nexveda Technology',
    seoDescription:
      'Custom business websites, landing pages and website redesigns by Nexveda Technology, Surat. Mobile-first, SEO-ready, easy to update, launched in 2–4 weeks.',
    proof: ['2–4 week launch', 'Mobile-first', 'SEO-ready', 'You own the code'],
    features: [
      'Designed from scratch in your brand colours',
      'Built for phones first, with SEO basics done',
      'WordPress or a CMS so you can edit it yourself',
      'Redesigns for old, slow or broken sites',
      'Enquiry form, WhatsApp button and Google Analytics'
    ],
    featureDetails: [
      { title: 'Business websites', text: 'Home, about, services, gallery and contact pages that explain what you do in plain words.' },
      { title: 'Landing pages', text: 'One page for one offer. Good for Google or Meta ads and product launches.' },
      { title: 'Website redesign', text: 'We keep the pages that already rank on Google and rebuild the rest.' },
      { title: 'WordPress & CMS', text: 'A custom WordPress theme or a headless CMS, set up so editing is simple.' },
      { title: 'Technical SEO', text: 'Page titles, descriptions, schema, sitemap and speed checks before launch.' },
      { title: 'Lead capture', text: 'Forms and WhatsApp buttons that reach you, plus analytics to see where leads come from.' }
    ],
    receive: [
      'A live website on your domain',
      'Full source code and admin access',
      'CMS walkthrough for your team',
      'Basic on-page SEO and Google Analytics',
      '30 days of free fixes after launch'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Next.js', 'React', 'WordPress', 'GSAP'],
    whoFor: [
      { title: 'New businesses', text: 'You are starting out and people keep asking for your website.' },
      { title: 'Old websites', text: 'Your site was made years ago, it is slow, and it looks broken on phones.' },
      { title: 'Running ads', text: 'You are paying for ads and sending people to a page that does not get enquiries.' }
    ],
    timeline: [
      { step: 'Discovery', time: 'Day 1–3', text: 'A call to understand your business, audience and goals, then a clear scope and quote.' },
      { step: 'Design', time: 'Week 1', text: 'Homepage design in Figma that you review and approve before we build.' },
      { step: 'Build', time: 'Week 1–3', text: 'Responsive development with a preview link so you can follow progress.' },
      { step: 'Launch', time: 'Week 2–4', text: 'Testing on phones and browsers, SEO checks, then go-live on your domain.' },
      { step: 'Support', time: 'Ongoing', text: '30 days of free fixes, then an optional monthly care plan.' }
    ],
    work: [
      { title: 'VERDORA Botanical Living', tag: 'E-commerce website', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', href: 'https://sanchitsharma217-arch.github.io/verdora/', external: true },
      { title: 'HAVENIX Architecture Studio', tag: 'Business website', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80', href: 'https://sanchitsharma217-arch.github.io/Havenix/', external: true },
      { title: 'ĀNGANAM Courtyard Kitchen', tag: 'Restaurant website', img: '/images/anganam-preview.jpg', href: 'https://mrstark0257.github.io/ANGANAM/', external: true }
    ],
    workLink: '/work/#concept-projects',
    faq: [
      { q: 'How long does a business website take?', a: 'Most business websites launch in 2–4 weeks. A single landing page can be ready in about a week. We confirm the timeline in your quote before we start.' },
      { q: 'Will I be able to update the website myself?', a: 'Yes. We can build on WordPress or a headless CMS and show you how to edit text, images and pages without touching code.' },
      { q: 'Do you redesign existing websites?', a: 'Yes. We keep the content and pages that already rank on Google, set up redirects where needed and replace the design and code underneath.' },
      { q: 'Is SEO included?', a: 'Technical and on-page SEO basics are included: page titles, descriptions, headings, schema, sitemap and fast loading. Ongoing SEO campaigns are not part of this service.' },
      { q: 'Who owns the website after launch?', a: 'You do. You get the full source code and admin access, with no lock-in.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss a website project."
  },
  {
    slug: 'ecommerce',
    num: '02',
    icon: 'cart',
    visual: 'checkout',
    name: 'E-commerce',
    short: 'Online stores, checkout, payments',
    headline: 'Your own online store, with payments working from day one.',
    description:
      'Product pages, cart and checkout set up for how people in India pay: UPI, cards and net banking through Razorpay, and Stripe if you sell abroad. You manage orders and stock from one admin.',
    seoTitle: 'E-commerce Website Development in Surat | Nexveda Technology',
    seoDescription:
      'Online store development by Nexveda Technology: product catalogues, smooth checkout, Razorpay, UPI and Stripe payments, order admin and GST invoices.',
    proof: ['Razorpay & UPI', 'Mobile checkout', 'Order admin', 'GST-ready invoices'],
    features: [
      'Product catalogue with search and filters',
      'Fast cart and mobile-friendly checkout',
      'Razorpay, UPI and Stripe payments',
      'Order, stock and customer admin',
      'GST invoices and order emails'
    ],
    featureDetails: [
      { title: 'Store design', text: 'Home, category and product pages with clear photos, prices and sizes.' },
      { title: 'Checkout & payments', text: 'Razorpay for UPI and cards, Stripe for international orders, and COD if you offer it.' },
      { title: 'Order management', text: 'Add products, update stock and see orders from one admin panel.' },
      { title: 'WooCommerce or custom', text: 'WooCommerce for most stores. Custom code when you need special pricing or workflows.' },
      { title: 'Invoices & emails', text: 'GST invoices and order, shipping and delivery emails sent automatically.' },
      { title: 'Shipping & tracking', text: 'Shipping charges by weight or pincode, and courier tracking links for customers.' }
    ],
    receive: [
      'A working store with payments live',
      'Product upload for your first catalogue',
      'Admin training for your team',
      'Payment gateway go-live support',
      '30 days of free fixes after launch'
    ],
    tech: ['WooCommerce', 'WordPress', 'Node.js', 'Laravel', 'Razorpay', 'Stripe', 'MySQL'],
    whoFor: [
      { title: 'Selling on marketplaces', text: 'You sell on Amazon or Meesho and want a store where you keep the customer and the margin.' },
      { title: 'Stores that feel stuck', text: 'Your current store is slow, hard to update, or people drop off at checkout.' },
      { title: 'Restaurants & local shops', text: 'You want orders and payments directly, without paying commission on every sale.' }
    ],
    timeline: [
      { step: 'Discovery', time: 'Day 1–3', text: 'Products, payments, shipping and the way you run orders, written up as a clear scope.' },
      { step: 'Design', time: 'Week 1–2', text: 'Home, category, product and checkout pages designed for you to approve.' },
      { step: 'Build', time: 'Week 2–5', text: 'Store, admin and payments built and connected on a preview link.' },
      { step: 'Launch', time: 'Week 4–6', text: 'Test orders, payment go-live and a final check on phones and browsers.' },
      { step: 'Support', time: 'Ongoing', text: '30 days of free fixes, then an optional monthly care plan.' }
    ],
    work: [
      { title: 'VERDORA Botanical Living', tag: 'Online store', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80', href: 'https://sanchitsharma217-arch.github.io/verdora/', external: true },
      { title: 'ĀNGANAM Courtyard Kitchen', tag: 'Online ordering', img: '/images/anganam-preview.jpg', href: 'https://mrstark0257.github.io/ANGANAM/', external: true },
      { title: 'Nexveda Templates Store', tag: 'Digital product store', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80', href: '/templates/', external: false }
    ],
    workLink: '/work/#concept-projects',
    faq: [
      { q: 'Do you build on WooCommerce or custom?', a: 'Both. WooCommerce is quicker and easy for your team to manage. A custom store makes sense when you need special pricing, workflows or integrations.' },
      { q: 'Which payment gateways can you connect?', a: 'Razorpay, UPI, PayU, Cashfree and Stripe are the most common. If you already have a gateway account, we connect that one.' },
      { q: 'Can you upload my products?', a: 'Yes. We set up your first catalogue from a spreadsheet you share and show your team how to add more.' },
      { q: 'Can you move my store from another platform?', a: 'Yes. We can move products, customers and order history where the old platform allows export.' },
      { q: 'How long does an online store take?', a: 'Most stores launch in 4–6 weeks, depending on the number of products, payment methods and integrations.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss an online store."
  },
  {
    slug: 'web-apps',
    num: '03',
    icon: 'layers',
    visual: 'dashboard',
    name: 'Web Apps & Custom Software',
    short: 'Dashboards, portals, booking, APIs',
    headline: 'Custom software for the work you now do in Excel and WhatsApp.',
    description:
      'Dashboards, client portals, booking systems and small internal tools, built around your process. The code is yours, and we document it so another developer could take it over.',
    seoTitle: 'Custom Web App & Software Development | Nexveda Technology',
    seoDescription:
      'Custom web applications by Nexveda Technology: admin dashboards, client portals, booking systems, API and payment integrations, and fintech interfaces.',
    proof: ['Clean, documented code', 'Role-based access', 'API-ready', 'You own the code'],
    features: [
      'Admin dashboards and client portals',
      'Booking, enquiry and order systems',
      'User logins with roles and permissions',
      'API, payment and third-party integrations',
      'Fintech and trading interfaces'
    ],
    featureDetails: [
      { title: 'Dashboards', text: 'Sales, bookings or stock on one screen, updated live, instead of five spreadsheets.' },
      { title: 'Client portals', text: 'Your clients log in to see their orders, documents or project status themselves.' },
      { title: 'Booking & ordering', text: 'Appointments, tables or tours booked online, with confirmations and reminders.' },
      { title: 'Integrations', text: 'Payment gateways, CRMs, Google Sheets, WhatsApp or any tool with an API.' },
      { title: 'Internal tools', text: 'Approvals, quotations, stock and records that today live in registers or Excel.' },
      { title: 'Fintech interfaces', text: 'Trading dashboards and webhook alerts, like our NEXUS FLOW PRO system.' }
    ],
    receive: [
      'A deployed web app on your server or cloud',
      'Full source code in a Git repository',
      'Technical documentation and API notes',
      'Admin and user walkthrough',
      '30 days of free fixes after launch'
    ],
    tech: ['React', 'Next.js', 'Node.js', 'Express', 'Laravel', 'PostgreSQL', 'MongoDB', 'REST APIs'],
    whoFor: [
      { title: 'Teams on Excel', text: 'Work runs on sheets, WhatsApp groups and email, and things get missed.' },
      { title: 'Startups', text: 'You have an idea and need a first version you can show users or investors.' },
      { title: 'Service businesses', text: 'Clients call every day asking for updates you could show them online.' }
    ],
    timeline: [
      { step: 'Discovery', time: 'Week 1', text: 'Users, screens, data and integrations mapped into a written scope and milestones.' },
      { step: 'Design', time: 'Week 1–2', text: 'Clickable prototype of the key screens for you to test and approve.' },
      { step: 'Build', time: 'Week 2–8', text: 'Development in short milestones with a staging link and regular demos.' },
      { step: 'Launch', time: 'Week 6–10', text: 'Testing, security checks, deployment and team walkthrough.' },
      { step: 'Support', time: 'Ongoing', text: '30 days of free fixes, then monthly support or new feature milestones.' }
    ],
    work: [
      { title: 'NEXUS FLOW PRO Algo System', tag: 'Trading system', img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80', href: '/work/#trading-systems', external: false },
      { title: 'AuraVoyage Luxury Travel', tag: 'Booking experience', img: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80', href: 'https://sanchitsharma217-arch.github.io/AuraVoyage/', external: true },
      { title: 'ĀNGANAM Thali Composer', tag: 'Interactive ordering', img: '/images/anganam-preview.jpg', href: 'https://mrstark0257.github.io/ANGANAM/', external: true }
    ],
    workLink: '/work/#trading-systems',
    faq: [
      { q: 'What does a custom web app cost?', a: 'It depends on the number of screens, users and integrations. After a discovery call we send a fixed quote split into milestones, so you know the cost before we start.' },
      { q: 'Can you build an MVP for my startup?', a: 'Yes. We help you choose the smallest set of features worth launching, then build it on a stack that can grow.' },
      { q: 'Can you connect my existing tools?', a: 'Usually, yes. If a tool has an API or export, we can connect it: payment gateways, CRMs, Google Sheets, WhatsApp and more.' },
      { q: 'Where will the app be hosted?', a: 'On your own cloud account or server, so you stay in control. We can set it up for you on providers like AWS, DigitalOcean or Vercel.' },
      { q: 'Do I get the source code?', a: 'Yes. You get the full source code in a Git repository with documentation.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss a web app idea."
  },
  {
    slug: 'crm',
    num: '04',
    icon: 'users',
    visual: 'pipeline',
    name: 'CRM & Lead Management',
    short: 'Custom CRM, sales pipeline, follow-ups',
    headline: 'Every lead in one place, and nobody forgets to follow up.',
    description:
      'We build simple CRMs around how your team actually sells. Leads from your website, WhatsApp, IndiaMART or calls land in one list, each one has an owner and a next step, and you can see what is stuck.',
    seoTitle: 'Custom CRM Development & Lead Management | Nexveda Technology',
    seoDescription:
      'Custom CRM software by Nexveda Technology, Surat: lead capture from website and WhatsApp, sales pipeline, quotations, follow-up reminders and reports.',
    proof: ['Built for your process', 'WhatsApp & web leads', 'Role-based access', 'You own the data'],
    features: [
      'Leads from website, WhatsApp and calls in one list',
      'Sales pipeline from enquiry to won',
      'Follow-up reminders for each salesperson',
      'Quotations and invoices from the CRM',
      'Reports on leads, sources and team performance'
    ],
    featureDetails: [
      { title: 'Lead capture', text: 'Website forms, WhatsApp, IndiaMART and manual entries all go into the same list.' },
      { title: 'Sales pipeline', text: 'Move each lead from new to quoted to won, and see at a glance what is stuck.' },
      { title: 'Follow-ups', text: 'Each lead gets a next date. The salesperson gets a reminder, and you can see who is behind.' },
      { title: 'Quotations', text: 'Make a quote from the lead itself and send it as a PDF on email or WhatsApp.' },
      { title: 'Team & roles', text: 'Salespeople see their own leads. Managers and owners see everything.' },
      { title: 'Reports', text: 'Leads by source, conversion by salesperson and monthly numbers without making Excel sheets.' }
    ],
    receive: [
      'A working CRM on your own server or cloud',
      'Your existing leads imported from Excel',
      'User logins for your team',
      'Training session for sales staff',
      '30 days of free fixes after launch'
    ],
    tech: ['React', 'Node.js', 'Laravel', 'PostgreSQL', 'MySQL', 'WhatsApp Cloud API', 'REST APIs'],
    whoFor: [
      { title: 'Leads in Excel', text: 'Your enquiries sit in sheets, notebooks and WhatsApp chats, and some get lost.' },
      { title: 'Growing sales teams', text: 'You have more than two salespeople and no clear view of who is doing what.' },
      { title: 'Off-the-shelf misfit', text: 'You tried a ready-made CRM, but it had too many features you don’t use and not the ones you need.' }
    ],
    timeline: [
      { step: 'Discovery', time: 'Week 1', text: 'We sit with your team, see how a lead moves today and write down the stages, fields and reports you need.' },
      { step: 'Design', time: 'Week 1–2', text: 'Clickable screens for the lead list, pipeline and reports so your team can try them first.' },
      { step: 'Build', time: 'Week 2–6', text: 'We build the CRM in parts with a test link, starting with lead capture and the pipeline.' },
      { step: 'Go live', time: 'Week 5–8', text: 'We import your old leads, create user logins and train your sales team.' },
      { step: 'Support', time: 'Ongoing', text: '30 days of free fixes, then monthly support or new features as you grow.' }
    ],
    work: [],
    workLink: null,
    workNote: 'Most CRMs we build are private to the client, so we don’t list them publicly. Ask us and we’ll show you a sample CRM set up for a business like yours.',
    faq: [
      { q: 'Why not just use Zoho or HubSpot?', a: 'They work well for many businesses. A custom CRM makes sense when your sales process is unusual, when per-user fees add up, or when you want it tied closely to your website and WhatsApp. If a ready-made CRM is the better fit, we’ll tell you.' },
      { q: 'Can it capture leads from WhatsApp and IndiaMART?', a: 'Yes. Website forms connect directly. WhatsApp works through the official WhatsApp Business (Cloud) API, and IndiaMART leads can be pulled in through their lead API.' },
      { q: 'Can you move our existing data?', a: 'Yes. We import leads and customers from Excel or CSV, and from other CRMs where they allow export.' },
      { q: 'Is there a monthly fee?', a: 'There is no per-user fee from us. You pay for your own hosting, and optionally a monthly support plan.' },
      { q: 'Who owns the CRM and the data?', a: 'You do. It runs on your server or cloud account, and you get the full source code.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss a CRM for my business."
  },
  {
    slug: 'design',
    num: '05',
    icon: 'pen',
    visual: 'brand',
    name: 'UI/UX, Brand & 3D Creative',
    short: 'Interfaces, brand identity, 3D & AI visuals',
    headline: 'Logos, app screens and product ads, designed in-house.',
    description:
      'Sanchit leads our design work: brand identity, website and app screens in Figma, 3D product ads and Amazon A+ images. We use AI tools for some visuals and finish every one by hand.',
    seoTitle: 'UI/UX Design, Branding & 3D Product Creatives | Nexveda Technology',
    seoDescription:
      'UI/UX design, brand identity, 3D product ads, AI visuals and Amazon A+ creatives by Nexveda Technology, Surat.',
    proof: ['Figma prototypes', 'Brand guidelines', '3D & AI visuals', 'Print & web ready'],
    features: [
      'Brand identity and logo systems',
      'UI/UX design with clickable Figma prototypes',
      '3D product ads and commercial visuals',
      'Amazon A+ and marketplace creatives',
      'Interactive 3D web experiences'
    ],
    featureDetails: [
      { title: 'Brand identity', text: 'Logo, colours, fonts and a short guide so your brand looks the same everywhere.' },
      { title: 'UI/UX design', text: 'Screens for websites and apps in Figma, clickable so you can try them before coding.' },
      { title: 'Design systems', text: 'Buttons, cards and type styles set up once, so new screens match the old ones.' },
      { title: '3D product ads', text: '3D renders and moving-type ads for product launches and social media.' },
      { title: 'Marketplace creatives', text: 'Amazon A+ content and listing images that explain the product at a glance.' },
      { title: 'AI-assisted visuals', text: 'AI helps with first drafts. The final image is edited by hand to fit your brand.' }
    ],
    receive: [
      'Source design files (Figma / PSD)',
      'Brand guide with logo, colours and fonts',
      'Export-ready assets for web, social and print',
      'Clickable prototype for UI projects',
      'Two rounds of revisions per deliverable'
    ],
    tech: ['Figma', 'Photoshop', 'Illustrator', 'Blender', 'Three.js', 'AI image tools'],
    whoFor: [
      { title: 'New brands', text: 'You need a logo and a look before you print cards, packaging or a website.' },
      { title: 'Product sellers', text: 'Your listing photos look like everyone else’s and the product does not stand out.' },
      { title: 'Before development', text: 'You want to see and test the screens before paying for the code.' }
    ],
    timeline: [
      { step: 'Brief', time: 'Day 1–2', text: 'Your audience, competitors and the feeling you want, collected in a short brief.' },
      { step: 'Concepts', time: 'Week 1', text: 'Two or three directions with moodboards for you to choose from.' },
      { step: 'Design', time: 'Week 1–3', text: 'The chosen direction developed into full screens, visuals or brand assets.' },
      { step: 'Revisions', time: 'Week 2–4', text: 'Two rounds of revisions based on your feedback.' },
      { step: 'Handover', time: 'Final', text: 'Source files, exports and a brand guide ready to use.' }
    ],
    work: [
      { title: 'AURORA DRIVE Brand & UI', tag: 'Brand identity & UI', img: '/images/aurora-drive-brand-system.webp', href: '/work/#branding-design', external: false },
      { title: 'FAST & WILD Sneaker Ad', tag: '3D product ad', img: '/images/sneaker-commercial-ad.webp', href: '/work/#branding-design', external: false },
      { title: 'Allo Jute Bag A+ Creative', tag: 'Marketplace creative', img: '/images/allo-jute-bag-infographic.jpg', href: '/work/#branding-design', external: false }
    ],
    workLink: '/work/#branding-design',
    faq: [
      { q: 'Can you design without building the website?', a: 'Yes. You can hire us for design only and receive Figma files your own developers can build from.' },
      { q: 'How many logo concepts do I get?', a: 'Usually two or three directions, then two rounds of revisions on the one you choose.' },
      { q: 'Do you make Amazon A+ content?', a: 'Yes. We design A+ modules, feature infographics and listing images to marketplace size guidelines.' },
      { q: 'Are AI-generated visuals safe to use commercially?', a: 'We use AI tools as a starting point and finish every visual by hand. We check that the final assets fit your brand and the tool licences allow commercial use.' },
      { q: 'What files will I receive?', a: 'Editable source files (Figma, PSD or AI) and exports in the formats you need for web, social and print.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss a design project."
  },
  {
    slug: 'ai-automation',
    num: '06',
    icon: 'spark',
    visual: 'flow',
    badge: 'New',
    name: 'AI & Automation',
    short: 'AI assistants, lead & workflow automation',
    headline: 'Stop answering the same WhatsApp questions all day.',
    description:
      'We set up AI assistants and simple automations that reply to common questions, save every lead in one place and send follow-ups on time. When a question needs a person, it goes to your team.',
    seoTitle: 'AI Chat Assistants & Business Automation | Nexveda Technology',
    seoDescription:
      'AI website and WhatsApp assistants, lead capture automation, follow-ups and workflow automation with n8n and APIs by Nexveda Technology, Surat.',
    proof: ['Website & WhatsApp', 'Works with your tools', 'Human hand-off', 'You own the setup'],
    features: [
      'AI assistants for your website and WhatsApp',
      'Lead capture into your CRM or Google Sheets',
      'Automatic follow-ups and reminders',
      'Scheduled social media posting',
      'Workflow automation between your apps'
    ],
    featureDetails: [
      { title: 'AI website assistant', text: 'Answers questions about prices, timings and services using only your own information.' },
      { title: 'WhatsApp automation', text: 'Quick replies, enquiry capture and order or booking updates on WhatsApp.' },
      { title: 'Lead capture', text: 'Form, chat and call-back leads all saved to one Google Sheet or CRM.' },
      { title: 'Follow-ups', text: 'Reminders go out on time even when everyone is busy.' },
      { title: 'Social scheduling', text: 'Plan a week of posts and let them publish on schedule.' },
      { title: 'App-to-app workflows', text: 'Data moves between your apps on its own, so nobody copy-pastes.' }
    ],
    receive: [
      'Working assistant or workflows on your accounts',
      'A simple map of every automation',
      'Admin access and a short training session',
      'Monitoring for the first month',
      'Documentation for future changes'
    ],
    tech: ['Claude API', 'OpenAI API', 'n8n', 'WhatsApp Cloud API', 'Webhooks', 'Google Sheets', 'Node.js'],
    whoFor: [
      { title: 'Same questions daily', text: 'Your staff reply to “price?” and “timing?” on WhatsApp all day.' },
      { title: 'Missed leads', text: 'Enquiries come from the site, Instagram and calls, and some never get a reply.' },
      { title: 'Copy-paste work', text: 'Someone types the same details into three different places.' }
    ],
    timeline: [
      { step: 'Audit', time: 'Day 1–3', text: 'We list the repetitive tasks and pick the ones worth automating first.' },
      { step: 'Prototype', time: 'Week 1', text: 'A working demo on your real questions or workflow for you to try.' },
      { step: 'Build', time: 'Week 1–3', text: 'Connections to your tools, hand-off rules and testing on real cases.' },
      { step: 'Launch', time: 'Week 2–4', text: 'Go live with monitoring and a short training for your team.' },
      { step: 'Improve', time: 'Ongoing', text: 'We review answers and results and tune the setup over time.' }
    ],
    work: [
      { title: 'NEXUS FLOW PRO Webhooks', tag: 'Automated alerts & execution', img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80', href: '/work/#trading-systems', external: false }
    ],
    workLink: '/work/#trading-systems',
    workNote: 'This is a new service for us, so we don’t have client demos to show yet. Tell us your use case and we’ll build a small test on your own questions before you decide.',
    faq: [
      { q: 'Will an AI assistant give wrong answers to customers?', a: 'We limit the assistant to your own approved content, add clear rules for what it should not answer and hand the conversation to a person when it is unsure.' },
      { q: 'Can it work on WhatsApp?', a: 'Yes, through the official WhatsApp Business (Cloud) API. You need a WhatsApp Business account, which we help you set up.' },
      { q: 'Which tools can you connect?', a: 'Most tools with an API or webhook: Google Sheets, CRMs, email, payment gateways, forms and your website.' },
      { q: 'Are there running costs?', a: 'Yes, AI and WhatsApp providers charge for usage. We estimate these costs with you before building, and the accounts stay in your name.' },
      { q: 'Can we start small?', a: 'Yes. We usually start with one assistant or one workflow, prove it saves time, then expand.' }
    ],
    whatsappText: "Hi Nexveda, I'd like to discuss AI or automation for my business."
  }
];

const care = {
  slug: 'care',
  name: 'Care & Performance Plan',
  text: 'Every month we update plugins, take backups, fix security issues, renew SSL and check speed, and we get an alert if the site goes down.',
  points: ['Updates & backups', 'Security & SSL', 'Uptime alerts', 'Speed checks']
};

const templatesStrip = {
  name: 'Ready-made Templates',
  text: 'Short on time or budget? Our ready-made templates are coming soon. We’ll set one up with your content and colours.',
  href: '/templates/'
};

module.exports = { services, care, templatesStrip, WHATSAPP };
