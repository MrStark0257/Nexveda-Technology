/* ==========================================================================
   NEXVEDA — SERVICES BUILDER
   Reads scripts/services-data.js and writes:
     1. The Services section inside index.html (between the SERVICES markers)
     2. services/<slug>/index.html for every service
   Run:  node scripts/build-services.js
   ========================================================================== */
const fs = require('fs');
const path = require('path');
const { services, care, templatesStrip, WHATSAPP } = require('./services-data');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://nexvedatechnology.com';
const CSS_VERSION = '4';
const JS_VERSION = '1';

const esc = (v) => String(v ?? '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const CTA_LABEL = {
  websites: 'Start a website project',
  ecommerce: 'Start an e-commerce project',
  'web-apps': 'Discuss your app idea',
  design: 'Start a design project',
  crm: 'Discuss your CRM',
  'ai-automation': 'Book an automation call'
};

/* ---------- Icons ---------- */
const svg = (inner, size = 24) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  globe: '<circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>',
  cart: '<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline>',
  pen: '<path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>',
  spark: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"></path>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
  check: '<polyline points="20 6 9 17 4 12"></polyline>',
  arrow: '<line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline>',
  external: '<path d="M7 17L17 7"></path><polyline points="8 7 17 7 17 16"></polyline>'
};
const icon = (name, size) => svg(ICONS[name], size);
const arrowSvg = '<svg class="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>';
const waSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.572-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>';

/* ---------- Mini visuals (pure HTML/CSS, styled in css/services.css) ---------- */
const VISUALS = {
  browser: () => `
        <div class="svx-vis svx-vis-browser" aria-hidden="true">
          <div class="vb-window">
            <div class="vb-bar"><i></i><i></i><i></i><span>yourbrand.com</span></div>
            <div class="vb-body">
              <div class="vb-hero"><b></b><b class="vb-short"></b><em></em></div>
              <div class="vb-cards"><span></span><span></span><span></span></div>
            </div>
          </div>
          <div class="vb-phone"><span class="vb-notch"></span><b></b><b class="vb-short"></b><span class="vb-block"></span><span class="vb-block"></span></div>
          <div class="vb-chip"><i></i>SEO-ready</div>
        </div>`,
  checkout: () => `
        <div class="svx-vis svx-vis-checkout" aria-hidden="true">
          <div class="vc-product"><span class="vc-thumb"></span><div><b>Your product</b><small>Qty 1 · In stock</small></div><strong>₹2,499</strong></div>
          <ol class="vc-steps">
            <li><span>01</span>Cart</li>
            <li><span>02</span>Checkout</li>
            <li><span>03</span>UPI · Card</li>
            <li><span>04</span>Paid ✓</li>
          </ol>
          <div class="vc-toast"><i>✓</i>Order confirmed · invoice emailed</div>
        </div>`,
  dashboard: () => `
        <div class="svx-vis svx-vis-dashboard" aria-hidden="true">
          <div class="vd-top"><span class="vd-title">Dashboard</span><span class="vd-live"><i></i>Live</span></div>
          <div class="vd-kpis"><div><small>Bookings</small><b>128</b></div><div><small>Pending</small><b>14</b></div><div><small>Clients</small><b>56</b></div></div>
          <div class="vd-chart"><span style="--h:42%"></span><span style="--h:65%"></span><span style="--h:50%"></span><span style="--h:78%"></span><span style="--h:60%"></span><span style="--h:88%"></span><span style="--h:72%"></span></div>
          <div class="vd-rows"><span></span><span></span></div>
        </div>`,
  brand: () => `
        <div class="svx-vis svx-vis-brand" aria-hidden="true">
          <div class="vbr-mark"><div class="vbr-cube"><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
          <div class="vbr-type"><b>Aa</b><small>Outfit · Inter</small></div>
          <div class="vbr-swatches"><span style="--c:#38bdf8"></span><span style="--c:#2563eb"></span><span style="--c:#0f172a"></span><span style="--c:#e2e8f0"></span></div>
          <div class="vbr-frame"><span></span><span></span></div>
        </div>`,
  pipeline: () => `
        <div class="svx-vis svx-vis-pipeline" aria-hidden="true">
          <div class="vp-col"><span class="vp-head">New <i>12</i></span><span class="vp-card"><b>Website enquiry</b><small>Follow up today</small></span><span class="vp-card"><b>WhatsApp lead</b><small>Call at 4 pm</small></span></div>
          <div class="vp-col"><span class="vp-head">Quoted <i>5</i></span><span class="vp-card vp-move"><b>IndiaMART lead</b><small>Quote sent</small></span><span class="vp-card"><b>Repeat customer</b><small>Awaiting reply</small></span></div>
          <div class="vp-col"><span class="vp-head">Won <i>8</i></span><span class="vp-card vp-won"><b>Order confirmed</b><small>₹48,000</small></span></div>
        </div>`,
  flow: () => `
        <div class="svx-vis svx-vis-flow" aria-hidden="true">
          <div class="vf-node"><span>01</span><div><b>New enquiry</b><small>WhatsApp · Website</small></div></div>
          <div class="vf-node"><span>02</span><div><b>AI assistant replies</b><small>From your approved answers</small></div></div>
          <div class="vf-node"><span>03</span><div><b>Lead saved</b><small>CRM · Google Sheets</small></div></div>
          <div class="vf-node"><span>04</span><div><b>Follow-up sent</b><small>Email · WhatsApp</small></div></div>
          <i class="vf-pulse"></i>
        </div>`
};

/* ==========================================================================
   1. HOME PAGE SECTION
   ========================================================================== */
function homeSection() {
  const tabs = services.map((s, i) => `
              <button class="svx-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab" id="svx-tab-${s.slug}" aria-controls="svx-panel-${s.slug}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-svx-tab="${s.slug}">
                <span class="svx-tab-num">${s.num}</span>
                <span class="svx-tab-icon">${icon(s.icon, 20)}</span>
                <span class="svx-tab-text"><strong>${esc(s.name)}</strong><small>${esc(s.short)}</small></span>${s.badge ? `
                <span class="svx-tab-badge">${esc(s.badge)}</span>` : ''}
              </button>`).join('');

  const panels = services.map((s, i) => `
            <article class="svx-panel glass-card${i === 0 ? ' is-active' : ''}" id="svx-panel-${s.slug}" role="tabpanel" aria-labelledby="svx-tab-${s.slug}" data-svx-panel="${s.slug}">
              <div class="svx-panel-beam" aria-hidden="true"></div>
              <div class="svx-panel-main">
                <span class="svx-kicker"><span class="svx-kicker-num">${s.num}</span> ${esc(s.name)}</span>
                <h3>${esc(s.headline)}</h3>
                <p class="svx-desc">${esc(s.description)}</p>
                <ul class="svx-features">${s.features.map((f) => `
                  <li><span class="svx-check">${icon('check', 14)}</span>${esc(f)}</li>`).join('')}
                </ul>
                <div class="svx-tech" aria-label="Technologies">${s.tech.slice(0, 6).map((t) => `<span>${esc(t)}</span>`).join('')}</div>
                <div class="svx-actions">
                  <a href="#contact" class="btn btn-primary-pill" data-service="${s.slug}"><span>${esc(CTA_LABEL[s.slug])}</span>${arrowSvg}</a>
                </div>
              </div>
              <aside class="svx-panel-side">${VISUALS[s.visual]()}
                <div class="svx-receive">
                  <h4>What you receive</h4>
                  <ul>${s.receive.slice(0, 4).map((r) => `
                    <li>${icon('check', 14)}${esc(r)}</li>`).join('')}
                  </ul>
                </div>
                <div class="svx-proof">${s.proof.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
${s.workLink ? `
                <a href="${s.workLink}" class="svx-work-link">See related work ${icon('arrow', 15)}</a>` : ''}
              </aside>
            </article>`).join('');

  return `<!-- SERVICES:START (generated by scripts/build-services.js — edit scripts/services-data.js instead) -->
      <section class="section svx-section" id="services">
        <div class="container">
          <div class="section-heading left-align reveal svx-heading">
            <div>
              <span class="eyebrow">WHAT WE DO</span>
              <h2>Services engineered <br/><span class="hero-title-highlight">for growth.</span></h2>
            </div>
            <p>We’re a two-person studio in Surat. These are the six things we do, and we stay on after launch.</p>
          </div>

          <div class="svx" data-svx>
            <div class="svx-rail" role="tablist" aria-label="Our services">${tabs}
              <p class="svx-rail-note">Not sure which one you need? <a href="#contact" data-service="other">Message us</a> and we’ll point you the right way.</p>
            </div>

            <div class="svx-stage">${panels}
            </div>
          </div>

          <div class="svx-extras">
            <article class="svx-extra glass-card reveal">
              <span class="svx-extra-icon">${icon('shield', 22)}</span>
              <div class="svx-extra-body">
                <h3>${esc(care.name)}</h3>
                <p>${esc(care.text)}</p>
                <div class="svx-proof">${care.points.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
              </div>
              <a href="#contact" class="svx-link" data-service="care">Ask about care plans ${icon('arrow', 16)}</a>
            </article>
            <article class="svx-extra glass-card reveal">
              <span class="svx-extra-icon">${icon('grid', 22)}</span>
              <div class="svx-extra-body">
                <h3>${esc(templatesStrip.name)}</h3>
                <p>${esc(templatesStrip.text)}</p>
              </div>
              <a href="${templatesStrip.href}" class="svx-link">Browse templates ${icon('arrow', 16)}</a>
            </article>
          </div>
        </div>
      </section>
      <!-- SERVICES:END -->`;
}

/* ==========================================================================
   2. SERVICE DETAIL PAGES
   ========================================================================== */
const HEADER = `    <header class="site-header">
      <nav class="navbar container">
        <a href="/" class="brand" aria-label="Nexveda Technology Home">
          <img src="/images/logo-dark.png?v=2" alt="Nexveda Technology Logo" class="brand-logo-img dark-logo-img" />
          <img src="/images/logo-light.png?v=2" alt="Nexveda Technology Logo" class="brand-logo-img light-logo-img" />
        </a>

        <div class="nav-links" id="navLinks">
          <a href="/#about">About</a>
          <a href="/#services" class="active" aria-current="page">Services</a>
          <a href="/work/">Work</a>
          <a href="/templates/">Templates</a>
          <a href="/#team">Team</a>
          <a href="/#process">Process</a>
          <a href="/#contact">Contact</a>
          <a href="/#contact" class="btn-nav-primary mobile-drawer-cta">Start a Project →</a>
        </div>

        <div class="nav-actions">
          <a href="/#contact" class="btn-nav-primary">Start a Project</a>
          <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
            <span></span><span></span><span></span>
          </button>
        </div>
      </nav>
      <div class="nav-backdrop" id="navBackdrop"></div>
    </header>`;

const FOOTER_SERVICES = services.map((s) => `          <a href="/services/${s.slug}/">${esc(s.name)}</a>`).join('\n');

const FOOTER = `    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a href="/" class="brand footer-brand" aria-label="Nexveda Technology Home">
            <img src="/images/logo-dark.png?v=2" alt="Nexveda Technology Logo" class="brand-logo-img dark-logo-img footer-logo-img" />
            <img src="/images/logo-light.png?v=2" alt="Nexveda Technology Logo" class="brand-logo-img light-logo-img footer-logo-img" />
          </a>
          <p>Premium websites, digital products, and scalable web experiences.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="/#about">About</a>
          <a href="/#services">Services</a>
          <a href="/work/">Work</a>
          <a href="/templates/">Templates</a>
          <a href="/#contact">Contact</a>
        </div>
        <div>
          <h3>Services</h3>
${FOOTER_SERVICES}
        </div>
        <div>
          <h3>Social</h3>
          <a href="https://www.linkedin.com/in/nexveda-technology" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:nexvedatechnologies@gmail.com">Email Us</a>
          <a href="tel:+919824999054">Call / WhatsApp</a>
          <a href="/#contact">Contact</a>
        </div>
        <div>
          <h3>Legal</h3>
          <a href="/legal/privacy-policy.html">Privacy Policy</a>
          <a href="/legal/terms-and-conditions.html">Terms &amp; Conditions</a>
        </div>
      </div>
      <div class="container footer-bottom">
        <span>© 2026 Nexveda Technology. All rights reserved.</span>
        <span><a href="/legal/privacy-policy.html">Privacy Policy</a> • <a href="/legal/terms-and-conditions.html">Terms &amp; Conditions</a></span>
      </div>
    </footer>`;

function jsonLd(s) {
  const url = `${SITE}/services/${s.slug}/`;
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      serviceType: s.name,
      description: s.description,
      url,
      areaServed: 'Worldwide',
      provider: {
        '@type': 'Organization',
        name: 'Nexveda Technology',
        url: `${SITE}/`,
        address: { '@type': 'PostalAddress', addressLocality: 'Surat', addressRegion: 'Gujarat', addressCountry: 'IN' }
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } }))
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/#services` },
        { '@type': 'ListItem', position: 3, name: s.name, item: url }
      ]
    }
  ];
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function servicePage(s) {
  const url = `${SITE}/services/${s.slug}/`;
  const startHref = `/?service=${s.slug}#contact`;
  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(s.whatsappText)}`;
  const others = services.filter((o) => o.slug !== s.slug);

  return `<!DOCTYPE html>
<!-- Generated by scripts/build-services.js — edit scripts/services-data.js instead -->
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <script src="../../js/gh-redirect.js" async></script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(s.seoTitle)}</title>
    <meta name="description" content="${esc(s.seoDescription)}" />
    <meta name="robots" content="index,follow" />
    <meta property="og:title" content="${esc(s.name)} — Nexveda Technology" />
    <meta property="og:description" content="${esc(s.seoDescription)}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${SITE}/images/og-image.jpg?v=2" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(s.name)} — Nexveda Technology" />
    <meta name="twitter:description" content="${esc(s.seoDescription)}" />
    <meta name="twitter:image" content="${SITE}/images/og-image.jpg?v=2" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#0f172a" />
    <link rel="icon" href="/favicon.ico?v=3" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="48x48" href="/images/favicon-48x48.png?v=3" />
    <link rel="icon" type="image/png" sizes="192x192" href="/images/favicon-192x192.png?v=3" />
    <link rel="apple-touch-icon" sizes="180x180" href="/images/apple-touch-icon.png?v=3" />
    <link rel="manifest" href="/site.webmanifest" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Outfit:wght@400;600;700;800;900&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="/css/styles.css?v=18" />
    <link rel="stylesheet" href="/css/work.css?v=7" />
    <link rel="stylesheet" href="/css/services.css?v=${CSS_VERSION}" />
    <script type="application/ld+json">${jsonLd(s)}</script>
  </head>
  <body class="work-body svp-body">
    <canvas id="workCanvas" class="bg-3d-canvas work-canvas" aria-hidden="true"></canvas>
    <div class="scroll-progress" id="scrollProgress"></div>

${HEADER}

    <main class="work-page svp">
      <!-- Hero -->
      <section class="svp-hero">
        <div class="container svp-hero-grid">
          <div class="svp-hero-text">
            <nav class="svp-crumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href="/#services">Services</a><span>/</span><span aria-current="page">${esc(s.name)}</span></nav>
            <span class="eyebrow">${s.num} · ${esc(s.name)}</span>
            <h1>${esc(s.headline)}</h1>
            <p class="svp-lead">${esc(s.description)}</p>
            <div class="svp-hero-actions">
              <a href="${startHref}" class="btn btn-primary-pill"><span>${esc(CTA_LABEL[s.slug])}</span>${arrowSvg}</a>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-secondary-pill">${waSvg}<span>Chat on WhatsApp</span></a>
            </div>
            <div class="svx-proof svp-proof">${s.proof.map((p) => `<span>${esc(p)}</span>`).join('')}</div>
          </div>
          <div class="svp-hero-visual">${VISUALS[s.visual]()}
          </div>
        </div>
      </section>

      <!-- Who it's for -->
      <section class="svp-section">
        <div class="container">
          <div class="svp-head">
            <span class="eyebrow">Who it's for</span>
            <h2>Who usually hires us for this</h2>
          </div>
          <div class="svp-who">${s.whoFor.map((w, i) => `
            <article class="svp-card glass-card">
              <span class="svp-card-num">0${i + 1}</span>
              <h3>${esc(w.title)}</h3>
              <p>${esc(w.text)}</p>
            </article>`).join('')}
          </div>
        </div>
      </section>

      <!-- What's included -->
      <section class="svp-section">
        <div class="container">
          <div class="svp-head">
            <span class="eyebrow">What's included</span>
            <h2>What we can do for you</h2>
          </div>
          <div class="svp-features">${s.featureDetails.map((f) => `
            <article class="svp-feature glass-card">
              <span class="svx-check">${icon('check', 14)}</span>
              <div>
                <h3>${esc(f.title)}</h3>
                <p>${esc(f.text)}</p>
              </div>
            </article>`).join('')}
          </div>
        </div>
      </section>

      <!-- Deliverables + tech -->
      <section class="svp-section">
        <div class="container svp-split">
          <div class="svp-receive glass-card">
            <span class="eyebrow">What you receive</span>
            <h2>When we hand over, you get</h2>
            <ul>${s.receive.map((r) => `
              <li><span class="svx-check">${icon('check', 14)}</span>${esc(r)}</li>`).join('')}
            </ul>
          </div>
          <div class="svp-tech glass-card">
            <span class="eyebrow">Built with</span>
            <h2>Tools we use</h2>
            <p>We choose based on your project and budget. If you already use a tool, we’ll usually work with it.</p>
            <div class="svx-tech svp-tech-chips">${s.tech.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          </div>
        </div>
      </section>

      <!-- Related work -->
      <section class="svp-section">
        <div class="container">
          <div class="svp-head svp-head-row">
            <div>
              <span class="eyebrow">${s.work.length ? 'Related work' : 'See it first'}</span>
              <h2>${s.work.length ? 'Projects we’ve built' : 'Want to see a sample?'}</h2>
            </div>
            ${s.workLink ? `<a href="${s.workLink}" class="svx-link">See all work ${icon('arrow', 16)}</a>` : ''}
          </div>
          <div class="svp-work${s.work.length === 1 ? ' svp-work-single' : ''}${s.work.length === 0 ? ' svp-work-empty' : ''}">${s.work.map((w) => `
            <a class="svp-work-card glass-card" href="${esc(w.href)}"${w.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>
              <span class="svp-work-img"><img loading="lazy" decoding="async" src="${esc(w.img)}" alt="${esc(w.title)}" /></span>
              <span class="svp-work-body">
                <small>${esc(w.tag)}</small>
                <strong>${esc(w.title)}</strong>
                <span class="svp-work-go">${w.external ? 'Live site' : 'View'} ${icon(w.external ? 'external' : 'arrow', 15)}</span>
              </span>
            </a>`).join('')}${s.workNote ? `
            <div class="svp-work-note glass-card">
              <p>${esc(s.workNote)}</p>
              <a href="${startHref}" class="svx-link">Request a demo ${icon('arrow', 16)}</a>
            </div>` : ''}
          </div>
        </div>
      </section>

      <!-- Process -->
      <section class="svp-section">
        <div class="container">
          <div class="svp-head">
            <span class="eyebrow">How it works</span>
            <h2>How a project runs</h2>
          </div>
          <ol class="svp-steps">${s.timeline.map((t, i) => `
            <li class="svp-step glass-card">
              <span class="svp-step-num">0${i + 1}</span>
              <span class="svp-step-time">${esc(t.time)}</span>
              <h3>${esc(t.step)}</h3>
              <p>${esc(t.text)}</p>
            </li>`).join('')}
          </ol>
        </div>
      </section>

      <!-- Engagement -->
      <section class="svp-section">
        <div class="container">
          <div class="svp-head">
            <span class="eyebrow">Ways to work with us</span>
            <h2>Two ways to work with us</h2>
          </div>
          <div class="svp-plans">
            <article class="svp-plan glass-card">
              <h3>Fixed project</h3>
              <p class="svp-plan-for">For a new website, store or app with a clear brief.</p>
              <ul>
                <li>${icon('check', 14)}Scope, timeline and price agreed up front</li>
                <li>${icon('check', 14)}Preview link and regular updates</li>
                <li>${icon('check', 14)}Source code and handover</li>
                <li>${icon('check', 14)}30 days of free fixes</li>
              </ul>
              <a href="${startHref}" class="btn btn-primary-pill"><span>Get a quote</span>${arrowSvg}</a>
            </article>
            <article class="svp-plan glass-card">
              <h3>${esc(care.name)}</h3>
              <p class="svp-plan-for">For sites already live that need regular looking after.</p>
              <ul>${care.points.map((p) => `
                <li>${icon('check', 14)}${esc(p)}</li>`).join('')}
              </ul>
              <a href="/?service=care#contact" class="btn-secondary-pill"><span>Ask about care plans</span></a>
            </article>
          </div>
        </div>
      </section>

      <!-- FAQ -->
      <section class="svp-section">
        <div class="container svp-faq-wrap">
          <div class="svp-head">
            <span class="eyebrow">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div class="svp-faq">${s.faq.map((f, i) => `
            <details class="svp-faq-item glass-card"${i === 0 ? ' open' : ''}>
              <summary>${esc(f.q)}<span aria-hidden="true">+</span></summary>
              <p>${esc(f.a)}</p>
            </details>`).join('')}
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="work-cta">
        <div class="container">
          <div class="work-cta-card glass-card">
            <h2>Have a project in mind?</h2>
            <p>Send us a few lines about what you need. We usually reply within a day.</p>
            <div class="svp-hero-actions svp-cta-actions">
              <a href="${startHref}" class="btn btn-primary-pill"><span>${esc(CTA_LABEL[s.slug])}</span>${arrowSvg}</a>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn-secondary-pill">${waSvg}<span>WhatsApp us</span></a>
            </div>
          </div>
        </div>
      </section>

      <!-- Other services -->
      <section class="svp-section svp-others-section">
        <div class="container">
          <div class="svp-head">
            <span class="eyebrow">Also from Nexveda</span>
            <h2>Other services</h2>
          </div>
          <div class="svp-others">${others.map((o) => `
            <a class="svp-other glass-card" href="/services/${o.slug}/">
              <span class="svx-tab-icon">${icon(o.icon, 20)}</span>
              <span><strong>${esc(o.name)}</strong><small>${esc(o.short)}</small></span>
              ${icon('arrow', 16)}
            </a>`).join('')}
          </div>
        </div>
      </section>
    </main>

${FOOTER}

    <div class="floating-actions" id="floatingActions">
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="float-btn float-whatsapp" aria-label="WhatsApp Us">${waSvg.replace('width="18" height="18"', 'width="22" height="22"')}</a>
    </div>

    <button class="scroll-top" id="scrollTop" aria-label="Scroll to top">↑</button>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js" defer></script>
    <script src="/js/work.js?v=9" defer></script>
  </body>
</html>
`;
}

/* ==========================================================================
   WRITE FILES
   ========================================================================== */
function writeHome() {
  const file = path.join(ROOT, 'index.html');
  const html = fs.readFileSync(file, 'utf8');
  const start = html.indexOf('<!-- SERVICES:START');
  const endMarker = '<!-- SERVICES:END -->';
  const end = html.indexOf(endMarker);
  if (start === -1 || end === -1) throw new Error('SERVICES markers not found in index.html');
  const next = html.slice(0, start) + homeSection() + html.slice(end + endMarker.length);
  fs.writeFileSync(file, next);
  console.log('Updated index.html services section');
}

function writePages() {
  services.forEach((s) => {
    const dir = path.join(ROOT, 'services', s.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.html'), servicePage(s));
    console.log(`Wrote services/${s.slug}/index.html`);
  });
}

writeHome();
writePages();

module.exports = { FOOTER_SERVICES, JS_VERSION };
