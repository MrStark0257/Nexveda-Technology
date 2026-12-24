/**
 * Nexveda Technology — Templates Marketplace Data
 * ================================================
 * Add or edit templates here. The marketplace renders automatically.
 *
 * Template Schema:
 *   id           {string}  Unique identifier
 *   name         {string}  Display name
 *   slug         {string}  URL-safe slug
 *   description  {string}  Short marketing description
 *   longDesc     {string}  Detailed description for details page
 *   category     {string}  One of the TEMPLATE_CATEGORIES keys
 *   price        {number}  Price in INR (0 = free)
 *   priceUSD     {number}  Price in USD
 *   thumbnail    {string}  Path or URL to preview image
 *   gallery      {Array}   Array of screenshot URLs
 *   previewUrl   {string}  Live preview URL (opened in iframe)
 *   technologies {Array}   Array of technology names
 *   features     {Array}   Array of feature descriptions
 *   pages        {Array}   List of pages included
 *   responsive   {boolean} Whether the template is responsive
 *   status       {string}  'available' | 'coming-soon'
 *   popular      {boolean} Whether to badge as popular
 *   isNew        {boolean} Whether to badge as new
 *   dateAdded    {string}  ISO date string
 */

const TEMPLATE_CATEGORIES = {
  all:        { label: 'All Templates', icon: '◈' },
  business:   { label: 'Business',      icon: '🏢' },
  agency:     { label: 'Agency',        icon: '🚀' },
  portfolio:  { label: 'Portfolio',     icon: '🎨' },
  saas:       { label: 'SaaS',         icon: '☁️' },
  ecommerce:  { label: 'E-commerce',   icon: '🛒' },
  landing:    { label: 'Landing Pages', icon: '📄' }
};

const TEMPLATES = [
  {
    id: 'tpl-001',
    name: 'VelocityX — SaaS Landing',
    slug: 'velocityx-saas-landing',
    description: 'A 10-page SaaS website with 3 homepage designs, 3 colour palettes, interactive demos, a savings calculator, and light and dark mode.',
    longDesc: 'VelocityX is a complete website for a software company. Choose from three homepage designs: a live street map, a dispatch board or a customer tracking page. Each has its own colour palette. Pricing, about, contact, sign-in, 404 and legal pages are included. The sample content is a delivery-route product, with small working demos visitors can try, a savings calculator and pricing with a yearly switch. It is plain HTML, CSS and JavaScript, so there is nothing to install, and the text, colours and font are easy to change.',
    category: 'saas',
    price: 4999,
    priceUSD: 59,
    thumbnail: '/images/templates/velocityx-desktop.webp',
    gallery: [
      '/images/templates/velocityx-desktop.webp',
      '/images/templates/velocityx-dispatch.webp',
      '/images/templates/velocityx-tracking.webp',
      '/images/templates/velocityx-pricing.webp',
      '/images/templates/velocityx-dark.webp'
    ],
    previewUrl: '/demos/velocityx/',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive'],
    features: [
      '3 homepage designs',
      '3 colour palettes, each with light and dark mode',
      'Animated street map drawn in code',
      'Interactive dispatch board and product demos',
      'Savings calculator with sliders',
      'Pricing with monthly/yearly switch and plan table',
      'Contact, trial and sign-in forms ready to connect',
      'Quote carousel, timeline and questions accordion'
    ],
    pages: ['Home: Live Map', 'Home: Dispatch Board', 'Home: Customer Tracking', 'Pricing', 'About', 'Contact', 'Sign In', '404', 'Privacy Policy', 'Terms of Service'],
    responsive: true,
    status: 'available',
    popular: false,
    isNew: true,
    dateAdded: '2026-12-24'
  },
  {
    id: 'tpl-002',
    name: 'Artisan — Creative Portfolio',
    slug: 'artisan-creative-portfolio',
    description: 'Minimal, elegant portfolio for designers, photographers, and creatives. Smooth scroll animations and masonry gallery layout.',
    longDesc: 'Artisan is a stunning creative portfolio template that lets your work speak for itself. Featuring a minimalist aesthetic with carefully choreographed scroll-triggered animations, a masonry gallery that adapts beautifully to any screen size, project detail pages with immersive image viewers, and a thoughtfully designed about section. Perfect for designers, photographers, illustrators, and creative professionals who want to make a lasting impression.',
    category: 'portfolio',
    price: 3999,
    priceUSD: 49,
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1545665277-5937489d95ea?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Lenis'],
    features: [
      'Masonry portfolio gallery',
      'Project detail pages with lightbox',
      'Smooth scroll animations (GSAP + Lenis)',
      'Interactive cursor effects',
      'About section with timeline',
      'Contact form with validation',
      'Image lazy loading & optimization',
      'SEO optimized markup'
    ],
    pages: ['Home', 'Portfolio', 'Project Detail', 'About', 'Contact'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-11-20'
  },
  {
    id: 'tpl-003',
    name: 'NovaCorp — Business Suite',
    slug: 'novacorp-business-suite',
    description: 'Professional multi-page business website with services showcase, team section, case studies, and lead generation forms.',
    longDesc: 'NovaCorp is a comprehensive business website template designed for corporations, consulting firms, and professional service providers. It includes a commanding hero section, detailed service pages with iconography, a team showcase with modal bio popups, case study pages with metrics and results, a testimonials section, blog-ready layout, and sophisticated contact forms with multi-step validation. Built to establish trust and generate qualified leads.',
    category: 'business',
    price: 5999,
    priceUSD: 69,
    thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Three.js', 'Node.js'],
    features: [
      'Multi-page business structure',
      'Services showcase with detail pages',
      'Team section with modal bios',
      'Case studies with metrics dashboard',
      'Client testimonials carousel',
      'Multi-step lead generation form',
      'Blog-ready layout',
      'Integrated 3D canvas background'
    ],
    pages: ['Home', 'About', 'Services', 'Service Detail', 'Case Studies', 'Team', 'Blog', 'Contact'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-09-05'
  },
  {
    id: 'tpl-004',
    name: 'LaunchPad — Startup Landing',
    slug: 'launchpad-startup-landing',
    description: 'Bold, conversion-focused landing page for startups and product launches. App mockups, waitlist forms, and social proof.',
    longDesc: 'LaunchPad is designed specifically for tech startups, product launches, and app introductions. It features a bold hero with app mockup showcase, an animated feature walkthrough section, social proof elements including user counts and media logos, a waitlist/early access signup form with email validation, pricing comparison cards, and a founder/team spotlight. Every pixel is optimized to convert visitors into early adopters.',
    category: 'landing',
    price: 2999,
    priceUSD: 35,
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'AOS'],
    features: [
      'Bold hero with app mockup showcase',
      'Animated feature walkthrough',
      'Social proof: user counts & media logos',
      'Waitlist / early-access signup form',
      'Pricing comparison cards',
      'Founder & team spotlight',
      'Mobile-first responsive design',
      'Performance optimized (95+ Lighthouse)'
    ],
    pages: ['Landing Page', 'Thank You Page'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-11-18'
  },
  {
    id: 'tpl-005',
    name: 'Meridian — Agency Pro',
    slug: 'meridian-agency-pro',
    description: 'Premium digital agency website with portfolio filterable grid, service cards, process timeline, and client showcase.',
    longDesc: 'Meridian is the definitive agency website template, built for digital agencies, design studios, and creative firms that want to showcase their work at the highest level. Features include a cinematic hero with video background support, a filterable portfolio grid with smooth category transitions, detailed case study pages, an interactive process timeline, service cards with hover animations, client logo ticker, and a sophisticated contact section with project scope estimator.',
    category: 'agency',
    price: 6999,
    priceUSD: 79,
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Three.js', 'Lenis'],
    features: [
      'Cinematic hero with video background support',
      'Filterable portfolio grid with smooth transitions',
      'Detailed case study pages',
      'Interactive process timeline',
      'Service cards with hover animations',
      'Client logo ticker',
      'Project scope estimator contact form',
      'Dark & light theme toggle'
    ],
    pages: ['Home', 'Work', 'Case Study', 'Services', 'About', 'Contact', 'Blog'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-08-20'
  },
  {
    id: 'tpl-006',
    name: 'StoreFront — E-commerce',
    slug: 'storefront-ecommerce',
    description: 'Modern e-commerce storefront with product grids, cart functionality, checkout flow, and product detail pages.',
    longDesc: 'StoreFront is a complete e-commerce website template designed for online retailers, D2C brands, and boutique stores. It includes a hero banner with promotional slides, a product grid with quick-view functionality, advanced filtering and sorting, product detail pages with image gallery and size/color selectors, a shopping cart with quantity controls, a multi-step checkout flow, and an order confirmation page. Ready for backend integration with any e-commerce platform.',
    category: 'ecommerce',
    price: 7999,
    priceUSD: 89,
    thumbnail: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage Cart'],
    features: [
      'Hero banner with promotional slides',
      'Product grid with quick-view',
      'Advanced filtering & sorting',
      'Product detail pages with image gallery',
      'Size & color variant selectors',
      'Shopping cart with quantity controls',
      'Multi-step checkout flow',
      'Order confirmation page'
    ],
    pages: ['Home', 'Shop', 'Product Detail', 'Cart', 'Checkout', 'Order Confirmation', 'About', 'Contact'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-07-10'
  },
  {
    id: 'tpl-007',
    name: 'Zenith — SaaS Dashboard',
    slug: 'zenith-saas-dashboard',
    description: 'Complete SaaS application dashboard with analytics, charts, tables, settings pages, and responsive sidebar navigation.',
    longDesc: 'Zenith is a premium SaaS dashboard template perfect for admin panels, analytics dashboards, and web application interfaces. It includes a collapsible sidebar navigation, a dashboard overview with KPI cards and interactive charts, data tables with search, filter, and pagination, user management pages, settings panel with profile editor, notification center, and a clean authentication flow (login, register, forgot password). Designed for productivity and clarity.',
    category: 'saas',
    price: 8999,
    priceUSD: 99,
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Chart.js'],
    features: [
      'Collapsible sidebar navigation',
      'Dashboard with KPI cards & charts',
      'Data tables with search, filter, pagination',
      'User management pages',
      'Settings panel with profile editor',
      'Notification center',
      'Authentication flow (login, register, reset)',
      'Dark & light mode'
    ],
    pages: ['Dashboard', 'Analytics', 'Users', 'Settings', 'Profile', 'Login', 'Register', 'Forgot Password'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-11-25'
  },
  {
    id: 'tpl-008',
    name: 'Catalyst — Startup Bundle',
    slug: 'catalyst-startup-bundle',
    description: 'All-in-one startup website bundle with landing page, about, pricing, blog, and documentation pages. Everything you need to launch.',
    longDesc: 'Catalyst is the ultimate startup website bundle that gives you everything you need to launch your brand online. It includes a conversion-optimized landing page, a comprehensive about page with team profiles and company timeline, a pricing page with plan comparison, a blog section with article templates, a documentation/help center, and a contact page with scheduling integration. Each page is carefully designed to work together as a cohesive brand experience.',
    category: 'business',
    price: 9999,
    priceUSD: 109,
    thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=800&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80'
    ],
    previewUrl: '',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Markdown Blog'],
    features: [
      'Conversion-optimized landing page',
      'About page with team & timeline',
      'Pricing page with plan comparison',
      'Blog section with article templates',
      'Documentation / help center',
      'Contact page with scheduling',
      'Changelog page',
      'Full SEO optimization'
    ],
    pages: ['Landing', 'About', 'Pricing', 'Blog', 'Blog Article', 'Docs', 'Changelog', 'Contact'],
    responsive: true,
    status: 'coming-soon',
    popular: false,
    isNew: false,
    dateAdded: '2026-11-24'
  }
];
