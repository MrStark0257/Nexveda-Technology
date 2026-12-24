/* ==========================================================================
   NEXVEDA — WORK PAGE (/work/)
   Header and menu, section tabs, mouse light on cards, case-study pop-ups,
   and the "floating screens" 3D background.
   ========================================================================== */
const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window && window.innerWidth <= 1024);
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Older links used #demo-websites; send them to the renamed section. */
if (location.hash === '#demo-websites') {
  history.replaceState(null, '', '#concept-projects');
  window.addEventListener('load', () => {
    const target = document.getElementById('concept-projects');
    if (target) target.scrollIntoView();
  });
}

/* ---------- Header, mobile menu, scroll progress, back to top ---------- */
(() => {
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.getElementById('navLinks');
  const navBackdrop = document.getElementById('navBackdrop');
  if (menuToggle && navLinks) {
    const closeMenu = () => {
      menuToggle.classList.remove('active');
      menuToggle.setAttribute('aria-expanded', 'false');
      navLinks.classList.remove('open');
      if (navBackdrop) navBackdrop.classList.remove('open');
      document.body.classList.remove('menu-open');
    };
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.classList.toggle('active', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      if (navBackdrop) navBackdrop.classList.toggle('open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
    });
    if (navBackdrop) navBackdrop.addEventListener('click', closeMenu);
    navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  const progress = document.getElementById('scrollProgress');
  const toTop = document.getElementById('scrollTop');
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && max > 0) progress.style.width = `${Math.min(100, (y / max) * 100)}%`;
    if (toTop) toTop.classList.toggle('visible', y > 400);
    if (header) header.classList.toggle('scrolled', y > 20);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' }));
})();

/* ---------- Section tabs: smooth jump + highlight the section on screen ---------- */
(() => {
  const tabs = [...document.querySelectorAll('.work-tab')];
  if (!tabs.length) return;
  tabs.forEach((tab) => tab.addEventListener('click', (e) => {
    const target = document.querySelector(tab.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', tab.getAttribute('href'));
  }));
  const setActive = (id) => tabs.forEach((t) => t.classList.toggle('is-active', t.getAttribute('href') === `#${id}`));
  if (!('IntersectionObserver' in window)) return;
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('.work-group[id]').forEach((g) => spy.observe(g));
})();

/* ---------- Mouse light + slight tilt on cards (desktop only) ---------- */
if (!isTouchDevice && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.documentElement.classList.add('nv-spot-on');
  let spotEvent = null;
  let spotFrame = 0;
  const updateSpot = () => {
    spotFrame = 0;
    const card = spotEvent.target.closest && spotEvent.target.closest('.portfolio-card');
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (spotEvent.clientX - rect.left) / rect.width;
    const y = (spotEvent.clientY - rect.top) / rect.height;
    card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
    card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    card.style.setProperty('--ry', `${((x - 0.5) * 5).toFixed(2)}deg`);
    card.style.setProperty('--rx', `${((0.5 - y) * 5).toFixed(2)}deg`);
  };
  document.addEventListener('pointermove', (e) => {
    spotEvent = e;
    if (!spotFrame) spotFrame = requestAnimationFrame(updateSpot);
  }, { passive: true });
}

/* ==========================================================================
   PORTFOLIO CASE STUDY POP-UP MODAL LOGIC
   ========================================================================== */
const caseModal = document.getElementById('caseModal');
const caseModalOverlay = document.getElementById('caseModalOverlay');
const caseModalClose = document.getElementById('caseModalClose');
const caseModalContent = document.getElementById('caseModalContent');

const caseStudiesData = {
  'VERDORA Botanical Living': {
    category: 'E-Commerce & Botanical Living',
    title: 'VERDORA — Premium Botanical Living Experience',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80',
    description: 'An editorial, nature-inspired e-commerce storefront crafted for rare botanical specimens, indoor/outdoor greenery, and architectural plant styling. Engineered with sub-second page transitions, dynamic inventory filtering, and an organic visual design system.',
    metric: '🌿 100/100 Core Web Vitals & Sub-Second Page Response',
    tech: ['React', 'Tailwind CSS', 'Vite', 'HTML5', 'Modern CSS Grid'],
    liveUrl: 'https://sanchitsharma217-arch.github.io/verdora/',
    repoUrl: 'https://github.com/sanchitsharma217-arch/verdora'
  },
  'HAVENIX Architecture Studio': {
    category: 'Architecture & Spatial Design',
    title: 'HAVENIX — International Architecture Studio',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80',
    description: 'An international architecture portfolio showcasing monolithic residential and civic structures. Features editorial typography, high-contrast imagery, smooth transitions, and a clean minimalist layout communicating spatial rigor.',
    metric: '🏛️ Editorial Layout with Smooth Transitions',
    tech: ['HTML5', 'Modern CSS', 'JavaScript', 'Responsive Grid'],
    liveUrl: 'https://sanchitsharma217-arch.github.io/Havenix/',
    repoUrl: 'https://github.com/sanchitsharma217-arch/Havenix'
  },
  'AuraVoyage Luxury Travel': {
    category: 'Hospitality & Luxury Travel',
    title: 'AuraVoyage — Luxury Tours & Fine Dining Booking',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    description: 'A bespoke luxury hospitality and travel portal offering curated world tours, 5-star resort reservations, reserved fine dining, and gourmet travel refreshment hampers with an intuitive interactive booking flow.',
    metric: '✈️ Interactive Itinerary Planning & Sub-Second Booking Flows',
    tech: ['React', 'Vite', 'JavaScript', 'Tailwind CSS', 'Interactive UI'],
    liveUrl: 'https://sanchitsharma217-arch.github.io/AuraVoyage/',
    repoUrl: 'https://github.com/sanchitsharma217-arch/AuraVoyage'
  },
  'ĀNGANAM Courtyard Kitchen': {
    category: 'Restaurant & Hospitality',
    title: 'ĀNGANAM — Heritage Indian Courtyard Kitchen',
    image: '/images/anganam-preview.jpg',
    description: 'A heritage Indian restaurant experience that brings regional kitchens together around one courtyard. Guests explore an 18-chapter regional menu in a page-turning menu book, build their own thali, discover regional spices in an interactive spice atlas, add dishes to a tray for online ordering, and reserve a table.',
    metric: '🍛 Interactive Thali Composer, Page-Turning Menu Book & Spice Atlas',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://mrstark0257.github.io/ANGANAM/',
    repoUrl: 'https://github.com/MrStark0257/ANGANAM'
  },
  'FETC Study Abroad Platform': {
    category: 'Education · Live Client Project',
    title: 'FETC — Study Abroad & Exam Prep Platform',
    image: '/images/fetc-thumbnail.jpg',
    description: 'FETC (Foreign English Tests Capital, by Gina Abroad Pvt. Ltd.) helps students in Surat study abroad and prepare for English and admission tests. We built their public website and the platform behind it. Students browse 9 study destinations, coaching for IELTS, PTE, TOEFL, SAT, GRE and GMAT, mock tests and a behavioural and career analysis report, then create an account to raise doubts and support tickets. Staff use an admin dashboard to manage leads (including bulk import and document uploads), users, pages, guides and the news ticker on the home page.',
    metric: '🎓 Live at fetc.in: Student Accounts, Admin Dashboard & Lead Management',
    tech: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://fetc.in/',
    liveLabel: 'Visit Live Site'
  },
  'Pavilion Nine': {
    category: 'Luxury Villas & Hospitality',
    title: 'Pavilion Nine — Architecture & Villas',
    image: '/images/pavilion-nine-preview.jpg',
    description: 'A showcase website for a fictional collection of private villas, designed like a printed architecture monograph in alabaster, obsidian and bronze. Every section moves with the scroll: the hero headline rises line by line, the archive lays out residences like a magazine spread, and "A Day at Pavilion Nine" pins and travels sideways from 07:40 to 20:15. Each residence opens into its own monograph with a gallery, specifications and a floor plan, and has a shareable link. The site also has ethos, process and material library sections, and an inquiry flow for private stays.',
    metric: '🏛️ Scroll-Driven Story, Residence Monographs & Stay Inquiries',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://sanchitsharma217-arch.github.io/pavilion-nine/',
    repoUrl: 'https://github.com/sanchitsharma217-arch/pavilion-nine'
  },
  'LUMA Refreshment': {
    category: 'Food & Beverage',
    title: 'LUMA — The Refreshment Spectrum',
    image: '/images/luma-thumbnail.jpg',
    description: 'A 3D-first showcase website for a fictional drinks brand. All 31 drinks (sodas, juices, energy drinks, iced tea, cold coffee, smoothies and mocktails) are real 3D products generated in code, with labels painted at runtime. Visitors scroll through six mood zones, watch a bottle pour into a glass as they scroll, build their own drink in the Mix Lab, and shop with filters, quick view, compare, favourites and a bag.',
    metric: '🥤 31 Live 3D Drinks, Scroll-Driven Pour Scene & Mix Lab',
    tech: ['React', 'TypeScript', 'Three.js', 'Vite'],
    liveUrl: 'https://mrstark0257.github.io/luma-refreshment/',
    repoUrl: 'https://github.com/MrStark0257/luma-refreshment'
  },
  'PayPulse Global': {
    category: 'Fintech & Payments',
    title: 'PayPulse Global Enterprise Gateway',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
    description: 'PayPulse is a next-generation multi-currency payment platform engineered for cross-border SaaS companies. We architected a microservices backend capable of handling 50k+ transactions per minute with sub-50ms gateway latency.',
    metric: '⚡ 4.2x Faster Checkout Velocity & 99.99% Gateway Uptime',
    tech: ['React', 'TypeScript', 'Node.js', 'Express', 'Redis', 'PostgreSQL', 'Stripe API']
  },
  'NEXUS FLOW PRO Algo System': {
    category: 'Fintech & Quantitative Trading',
    title: 'NEXUS FLOW PRO — Algorithmic Execution System',
    image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=900&q=80',
    description: 'An institutional-grade algorithmic execution engine engineered in Pine Script v6. Eliminates common market traps through multi-timeframe trend alignment (200 EMA Macro filter + HTF confirmation), mathematical anti-chop detection (ADX, Choppiness Index, Market Efficiency Ratio), persistent dynamic S/R barriers, and zero-delay automated JSON webhooks for bot execution.',
    metric: '🛡️ Anti-Chop Guard, Dynamic S/R Barriers & Real-Time JSON Webhooks',
    tech: ['Pine Script v6', 'TradingView Engine', 'JSON Webhooks', 'Risk & Break-Even Engine', 'Quant Logic']
  },
  'Branding, 3D Ads & UI Design Systems': {
    category: 'Branding & Design Systems',
    title: 'Branding, 3D Ads & UI Design Systems',
    image: '/images/wanderly-travel-ui-system.webp',
    gallery: [
      { src: '/images/sneaker-commercial-ad.webp', title: 'FAST & WILD — Sneaker 3D Typography Commercial Ad (Photoshop)' },
      { src: '/images/wanderly-travel-ui-system.webp', title: 'WANDERLY — Travel & Adventure Platform Brand & Editorial UI (Figma)' },
      { src: '/images/allo-jute-bag-infographic.jpg', title: 'Allo Kitchenware — Eco Jute Bag Feature Infographic (Amazon A+)' },
      { src: '/images/aurora-drive-brand-system.webp', title: 'AURORA DRIVE — Luxury Automotive Brand Identity & Fleet UI (Figma)' }
    ],
    description: 'An expansive creative showcase combining high-energy 3D commercial advertising, Amazon A+ e-commerce marketing infographics, and full-scale Figma web design systems engineered with comprehensive typography scales, color tokens, and responsive UI components.',
    metric: '🎨 Dual-Discipline: High-Impact 3D Product Ads + Scalable Figma Design Systems',
    tech: ['Adobe Photoshop', 'Figma', '3D Typography', 'Amazon A+ Layouts', 'Brand Guidelines', 'Design Tokens']
  },
  'Commercial Product Ads & D2C Creatives': {
    category: 'Commercial Art & D2C Graphics',
    title: 'Commercial 3D Product Campaigns & Marketplace Infographics',
    image: '/images/sneaker-commercial-ad.webp',
    gallery: [
      { src: '/images/sneaker-commercial-ad.webp', title: 'FAST & WILD — Sneaker 3D Kinetic Typography Action Ad' },
      { src: '/images/allo-jute-bag-infographic.jpg', title: 'Allo Kitchenware — Eco Jute Bag Feature Callouts (Amazon A+)' }
    ],
    description: 'Commercial art direction tailored for high-conversion retail advertising. Features kinetic 3D typography for athletic footwear ("FAST & WILD") with explosive spatial composition, alongside a clean Amazon A+ marketplace infographic for Allo Kitchenware highlighting bottle holders, insulated lining, and organic jute textures.',
    metric: '🚀 High-Impact Visual Hierarchy & E-Commerce Conversion Optimization',
    tech: ['Adobe Photoshop', '3D Typography', 'Photo Manipulation', 'Amazon A+ Content', 'Product Retouching', 'Visual Hierarchy']
  },
  'AURORA & WANDERLY — Brand Systems & Web UI': {
    category: 'Web Graphic Design & Brand Systems',
    title: 'AURORA DRIVE & WANDERLY — Comprehensive Brand & UI Systems',
    image: '/images/aurora-drive-brand-system.webp',
    gallery: [
      { src: '/images/aurora-drive-brand-system.webp', title: 'AURORA DRIVE — Luxury Car Rental Brand Identity & Desktop/Mobile UI' },
      { src: '/images/wanderly-travel-ui-system.webp', title: 'WANDERLY — Travel & Adventure Platform Brand Identity & Editorial UI' }
    ],
    description: 'Two flagship Figma design systems crafted with bespoke brand identities. AURORA DRIVE establishes a luxury automotive aesthetic with champagne gold palettes, Playfair typography, fleet cards, and mobile booking flows. WANDERLY crafts a human, vibrant travel discovery experience with ocean teal accents, torn paper textures, compass motifs, and modular travel itinerary components.',
    metric: '💎 Complete Multi-Device UI Kits, Design Tokens & Brand Style Guides',
    tech: ['Figma', 'UI/UX Design', 'Design Systems', 'Typography Hierarchies', 'Color Token Systems', 'Mobile Prototyping']
  },
  'Apex Vision Brand Identity': {
    category: 'Branding & Design System',
    title: 'Apex Vision Vector Brand System',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=80',
    description: 'Comprehensive visual branding package including scalable vector icon sets, dark/light design system guidelines, typography scales, and promotional media kit.',
    metric: '🎨 Complete Design System Token Guidelines',
    tech: ['Figma', 'Illustrator', 'Design Tokens', 'CSS Variables']
  },
  'Veloce Fintech Portal': {
    category: 'Fintech & Trading',
    title: 'Veloce High-Frequency Trading Interface',
    image: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=900&q=80',
    description: 'High-speed web dashboard for financial traders featuring real-time candle charts, order book feeds, and sub-millisecond websocket updates.',
    metric: '📈 99.99% Live Service Uptime',
    tech: ['React', 'TypeScript', 'WebSockets', 'Canvas API']
  }
};

function openCaseStudy(title) {
  const data = caseStudiesData[title] || {
    category: 'Featured Work',
    title: title,
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    description: 'A custom high-performance web development project built by Nexveda Technology.',
    metric: '⭐ 100/100 Core Web Vitals & Premium Glass UI',
    tech: ['React', 'Node.js', 'HTML5', 'CSS3']
  };

  const techChips = data.tech.map((t) => `<span class="modal-chip modal-chip-design">${t}</span>`).join(' ');

  let mediaHtml = '';
  if (data.gallery && data.gallery.length > 0) {
    mediaHtml = `
      <div class="case-media-gallery">
        <div class="gallery-main-view">
          <img id="galleryMainImg" src="${data.gallery[0].src}" alt="${data.gallery[0].title}" />
          <div class="gallery-caption" id="galleryCaption">${data.gallery[0].title}</div>
        </div>
        ${data.gallery.length > 1 ? `
          <div class="gallery-thumbnails">
            ${data.gallery.map((item, idx) => `
              <button type="button" class="gallery-thumb-btn ${idx === 0 ? 'active' : ''}" data-src="${item.src}" data-caption="${item.title}" title="${item.title}">
                <img src="${item.src}" alt="${item.title}" />
                <span class="thumb-index">#${idx + 1}</span>
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>
    `;
  } else {
    mediaHtml = `
      <div class="case-media">
        <img src="${data.image}" alt="${data.title}" />
      </div>
    `;
  }

  if (caseModalContent) {
    caseModalContent.innerHTML = `
      <div class="case-modal-inner">
        <span class="summary-badge">${data.category}</span>
        <h2>${data.title}</h2>
        <div class="case-modal-grid">
          ${mediaHtml}
          <div class="case-details">
            <p>${data.description}</p>
            <div class="case-meta">
              <div class="meta-block">
                <strong>Impact &amp; Key Metric:</strong>
                <span>${data.metric}</span>
              </div>
              <div class="meta-block">
                <strong>Technologies Used:</strong>
                <div class="tech-chips-row">${techChips}</div>
              </div>
            </div>
            <div class="case-actions" style="display: flex; gap: 0.8rem; align-items: center; flex-wrap: wrap; margin-top: 1.5rem;">
              ${data.liveUrl ? `
                <a href="${data.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-pill" style="border-color: rgba(16, 185, 129, 0.4); color: #34d399;">
                  <span>${data.liveLabel || 'View Live Site'} ↗</span>
                </a>
              ` : ''}
              ${data.repoUrl ? `
                <a href="${data.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary-pill" style="border-color: rgba(56, 189, 248, 0.3);">
                  <span>GitHub Repo ↗</span>
                </a>
              ` : ''}
              <a href="/#contact" class="btn btn-primary-pill case-inquire-btn">
                <span>Inquire About Similar Build</span>
                <svg class="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const inquireBtn = caseModalContent.querySelector('.case-inquire-btn');
    if (inquireBtn) {
      inquireBtn.addEventListener('click', closeCaseModal);
    }

    // Bind gallery thumbnail switching
    caseModalContent.querySelectorAll('.gallery-thumb-btn').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        caseModalContent.querySelectorAll('.gallery-thumb-btn').forEach((b) => b.classList.remove('active'));
        thumb.classList.add('active');
        const mainImg = caseModalContent.querySelector('#galleryMainImg');
        const caption = caseModalContent.querySelector('#galleryCaption');
        if (mainImg) {
          mainImg.style.opacity = '0.3';
          mainImg.src = thumb.dataset.src;
          mainImg.onload = () => { mainImg.style.opacity = '1'; };
        }
        if (caption) {
          caption.textContent = thumb.dataset.caption;
        }
      });
    });
  }

  if (caseModal) {
    caseModal.classList.add('active');
    caseModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeCaseModal() {
  if (caseModal) {
    caseModal.classList.remove('active');
    caseModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

// Bind case study links
document.querySelectorAll('.portfolio-card .btn-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const cardTitle = link.closest('.portfolio-card')?.querySelector('h3')?.textContent?.trim();
    if (cardTitle) {
      openCaseStudy(cardTitle);
    }
  });
});

// Also allow clicking directly on the image holder to open case study
document.querySelectorAll('.portfolio-card .portfolio-img-holder').forEach((holder) => {
  holder.style.cursor = 'pointer';
  holder.addEventListener('click', (e) => {
    if (e.target.closest('.design-filter-trigger')) return;
    const cardTitle = holder.closest('.portfolio-card')?.querySelector('h3')?.textContent?.trim();
    if (cardTitle) {
      openCaseStudy(cardTitle);
    }
  });
});

if (caseModalOverlay) caseModalOverlay.addEventListener('click', closeCaseModal);
if (caseModalClose) caseModalClose.addEventListener('click', closeCaseModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && caseModal && caseModal.classList.contains('active')) {
    closeCaseModal();
  }
});


/* ==========================================================================
   FLOATING SCREENS 3D
   Thin glass "website screens" drift at different depths with light flowing
   along their edges (same flow as the home page cubes). They lean towards
   the mouse and the view moves gently as the page scrolls.
   ========================================================================== */
(() => {
  const canvas = document.getElementById('workCanvas');
  if (!canvas || typeof THREE === 'undefined') return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isTouchDevice, powerPreference: 'low-power' });
  } catch (err) {
    return; // no WebGL: the page works without the background
  }
  const mobile = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 140);
  camera.position.set(0, 0, 30);

  // Light pulses along the edges: near-white head, cyan to violet tail
  const FLOW_DIR = new THREE.Vector3(1, -1, 0).normalize();
  const flow = {
    uTime: { value: 0 },
    uDir: { value: FLOW_DIR },
    uMin: { value: -30 },
    uSpan: { value: 60 },
    uPeriod: { value: 6 },
    uWaves: { value: 1.6 },
    uHead: { value: new THREE.Color(0xe0f2fe) },
    uCyan: { value: new THREE.Color(0x38bdf8) },
    uViolet: { value: new THREE.Color(0x8b5cf6) }
  };
  const edgeMaterial = (opacity) => new THREE.ShaderMaterial({
    uniforms: Object.assign({ uOpacity: { value: opacity } }, flow),
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 vWorld;
      void main() {
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform float uTime, uMin, uSpan, uPeriod, uWaves, uOpacity;
      uniform vec3 uDir, uHead, uCyan, uViolet;
      varying vec3 vWorld;
      void main() {
        float u = (dot(vWorld, uDir) - uMin) / uSpan;
        float ph = fract(uTime / uPeriod - u * uWaves);
        float tail = exp(-ph * 6.0);
        float head = exp(-ph * 60.0);
        vec3 flowCol = mix(uCyan, uViolet, smoothstep(0.03, 0.3, ph));
        flowCol = mix(flowCol, uHead, head);
        float glow = clamp(tail * 0.85 + head, 0.0, 1.0);
        vec3 col = mix(vec3(0.75, 0.85, 1.0), flowCol, smoothstep(0.0, 0.25, glow));
        gl_FragColor = vec4(col, clamp(uOpacity + glow * (1.0 - uOpacity), 0.0, 1.0));
      }`
  });

  // Simple wireframe "website" drawings for the screens
  const rr = (g, x, y, w, h, r) => {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); g.fill();
  };
  const screenTexture = (kind) => {
    const phone = kind === 'phone';
    const c = document.createElement('canvas');
    c.width = phone ? 256 : 512;
    c.height = phone ? 512 : 320;
    const g = c.getContext('2d');
    const W = c.width, H = c.height;
    const a = (v) => { g.fillStyle = `rgba(255,255,255,${v})`; };
    // top bar
    a(0.18); g.fillRect(0, 0, W, phone ? 44 : 30);
    if (!phone) { a(0.7); [16, 30, 44].forEach((x) => { g.beginPath(); g.arc(x, 15, 4.5, 0, Math.PI * 2); g.fill(); }); a(0.25); rr(g, 70, 9, 180, 12, 6); }
    else { a(0.5); rr(g, 20, 16, 60, 10, 5); rr(g, W - 60, 16, 40, 10, 5); }
    if (kind === 'site') {
      a(0.75); rr(g, 28, 62, 230, 18, 6); a(0.55); rr(g, 28, 90, 180, 18, 6);
      a(0.25); rr(g, 28, 122, 210, 9, 4); rr(g, 28, 138, 170, 9, 4);
      a(0.7); rr(g, 28, 162, 92, 24, 12);
      a(0.22); rr(g, 290, 58, 192, 130, 12);
      a(0.16); [28, 190, 352].forEach((x) => rr(g, x, 214, 132, 82, 10));
    } else if (kind === 'shop') {
      a(0.6); rr(g, 28, 52, 200, 16, 6);
      for (let i = 0; i < 4; i++) {
        const x = 28 + i * 118;
        a(0.2); rr(g, x, 84, 104, 120, 10);
        a(0.5); rr(g, x + 10, 214, 70, 9, 4);
        a(0.3); rr(g, x + 10, 230, 44, 9, 4);
        a(0.6); rr(g, x + 10, 252, 84, 20, 10);
      }
    } else if (kind === 'dash') {
      a(0.14); g.fillRect(0, 30, 96, H - 30);
      a(0.45); for (let i = 0; i < 5; i++) rr(g, 16, 54 + i * 30, 64, 9, 4);
      a(0.2); [116, 248, 380].forEach((x) => rr(g, x, 48, 116, 58, 10));
      g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 3; g.beginPath();
      [[120, 270], [170, 230], [220, 248], [270, 186], [320, 206], [370, 150], [420, 168], [480, 128]].forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
      g.stroke();
    } else {
      a(0.22); rr(g, 18, 64, W - 36, 150, 14);
      a(0.7); rr(g, 18, 232, 170, 14, 6); a(0.3); rr(g, 18, 256, 200, 9, 4); rr(g, 18, 272, 150, 9, 4);
      a(0.16); rr(g, 18, 300, W - 36, 80, 12); rr(g, 18, 392, W - 36, 50, 12);
      a(0.7); rr(g, 18, H - 52, W - 36, 30, 15);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  };
  const textures = { site: screenTexture('site'), shop: screenTexture('shop'), dash: screenTexture('dash'), phone: screenTexture('phone') };

  // x, y, z, width, layout, turn, tint
  const layout = [
    [-24, 8, -12, 9, 'site', 0.6, 0x38bdf8],
    [24, 11, -16, 10, 'shop', -0.65, 0xa78bfa],
    [-30, -7, -20, 8, 'dash', 0.7, 0x60a5fa],
    [25, -8, -9, 3, 'phone', -0.55, 0x34d399],
    [-12, 17, -30, 7, 'site', 0.35, 0xf472b6],
    [15, -19, -24, 8, 'site', -0.45, 0x38bdf8],
    [-21, -20, -12, 3, 'phone', 0.55, 0xfb923c],
    [33, 3, -30, 9, 'dash', -0.7, 0x818cf8],
    [2, 24, -38, 10, 'shop', 0, 0x60a5fa],
    [-36, 16, -34, 3.2, 'phone', 0.6, 0xa78bfa]
  ];
  const screens = [];
  const glassGeo = new THREE.PlaneGeometry(1, 1);
  (mobile ? layout.slice(0, 6) : layout).forEach(([x, y, z, w, kind, turn, tint], i) => {
    const phone = kind === 'phone';
    const h = phone ? w * 2 : w * 0.625;
    const group = new THREE.Group();
    const glass = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({
      color: 0x0b1630, transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthWrite: false
    }));
    glass.scale.set(w, h, 1);
    group.add(glass);
    const content = new THREE.Mesh(glassGeo, new THREE.MeshBasicMaterial({
      map: textures[kind], color: tint, transparent: true, opacity: 0.36,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    }));
    content.scale.set(w * 0.96, h * 0.94, 1);
    content.position.z = 0.02;
    group.add(content);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(w, h)), edgeMaterial(0.22));
    group.add(edges);
    const px = mobile ? x * 0.45 : x;
    group.position.set(px, y, z);
    group.rotation.y = turn;
    group.userData = { y, turn, phase: i * 1.7, speed: 0.35 + (i % 4) * 0.08 };
    scene.add(group);
    screens.push(group);
  });

  // Extent of the flow across all screens
  const span = screens.map((s) => s.position.dot(FLOW_DIR));
  flow.uMin.value = Math.min(...span) - 6;
  flow.uSpan.value = Math.max(...span) - Math.min(...span) + 12;

  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  window.addEventListener('resize', resize, { passive: true });
  resize();

  let mx = 0, my = 0, cx = 0, cy = 0;
  if (!isTouchDevice) {
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    }, { passive: true });
  }

  const draw = (now) => {
    const t = now / 1000;
    flow.uTime.value = t;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const scrollP = window.scrollY / max;
    cx += (mx - cx) * 0.05;
    cy += (my - cy) * 0.05;
    camera.position.x += (cx * 3 - camera.position.x) * 0.06;
    camera.position.y += (-scrollP * 16 - cy * 2 - camera.position.y) * 0.06;
    camera.lookAt(camera.position.x * 0.3, camera.position.y, 0);
    screens.forEach((s) => {
      const u = s.userData;
      s.position.y = u.y + Math.sin(t * u.speed + u.phase) * 0.7;
      s.rotation.y = u.turn + Math.sin(t * 0.3 + u.phase) * 0.07 + cx * 0.25;
      s.rotation.x = Math.sin(t * 0.25 + u.phase) * 0.05 + cy * 0.15;
    });
    renderer.render(scene, camera);
  };

  if (prefersReducedMotion) {
    draw(0);
    canvas.classList.add('is-ready');
    return;
  }

  let frame = 0;
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    draw(now);
  };
  frame = requestAnimationFrame((now) => {
    loop(now);
    canvas.classList.add('is-ready');
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
    else if (!frame) frame = requestAnimationFrame(loop);
  });
})();
