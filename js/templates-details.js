/**
 * Nexveda Technology — Template Details Page Controller
 */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const id = params.get('id');
  const mainEl = document.getElementById('detailsMain');

  function formatINR(amount) {
    if (!amount || amount === 0) return 'Free';
    return '₹' + Number(amount).toLocaleString('en-IN');
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function findTemplate() {
    if (typeof TEMPLATES === 'undefined' || !Array.isArray(TEMPLATES)) return null;
    if (slug) return TEMPLATES.find((t) => t.slug === slug) || null;
    if (id) return TEMPLATES.find((t) => t.id === id) || null;
    return TEMPLATES[0] || null;
  }

  function renderDetails(tpl) {
    if (!mainEl) return;

    if (!tpl) {
      mainEl.innerHTML = `
        <div class="tpl-empty">
          <div class="tpl-empty-icon">◈</div>
          <h3>Template Not Found</h3>
          <p>The template you requested does not exist or may have been moved.</p>
          <a href="templates.html" class="tpl-reset-btn">← Back to Templates</a>
        </div>
      `;
      return;
    }

    document.title = `${tpl.name} — Template Details | Nexveda Technology`;
    const catLabel = (typeof TEMPLATE_CATEGORIES !== 'undefined' && TEMPLATE_CATEGORIES[tpl.category]?.label) || tpl.category;
    const gallery = tpl.gallery && tpl.gallery.length ? tpl.gallery : [tpl.thumbnail];
    const isComingSoon = tpl.status === 'coming-soon';

    const thumbsHtml = gallery
      .map(
        (img, idx) =>
          `<img src="${escapeHtml(img)}" alt="${escapeHtml(tpl.name)} screenshot ${idx + 1}" class="tpl-details-thumb${
            idx === 0 ? ' active' : ''
          }" data-src="${escapeHtml(img)}" />`
      )
      .join('');

    const featuresHtml = (tpl.features || [])
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join('');

    const techHtml = (tpl.technologies || [])
      .map((t) => `<span class="tpl-tech-pill">${escapeHtml(t)}</span>`)
      .join('');

    const pagesHtml = (tpl.pages || [])
      .map((p) => `<li>${escapeHtml(p)}</li>`)
      .join('');

    const previewUrl = `template-preview.html?slug=${encodeURIComponent(tpl.slug)}`;
    const buyUrl = `template-checkout.html?slug=${encodeURIComponent(tpl.slug)}`;

    mainEl.innerHTML = `
      <nav class="tpl-details-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <a href="templates.html">Templates</a>
        <span>/</span>
        <span>${escapeHtml(tpl.name)}</span>
      </nav>

      <div class="tpl-details-header">
        <div class="tpl-details-gallery">
          <img src="${escapeHtml(gallery[0])}" alt="${escapeHtml(tpl.name)}" class="tpl-details-main-img" id="detailsMainImg" />
          ${gallery.length > 1 ? `<div class="tpl-details-thumbs" id="detailsThumbs">${thumbsHtml}</div>` : ''}
        </div>

        <div class="tpl-details-info">
          <span class="tpl-details-category">${escapeHtml(catLabel)}</span>
          <h1 class="tpl-details-name">${escapeHtml(tpl.name)}</h1>
          <p class="tpl-details-desc">${escapeHtml(tpl.longDesc || tpl.description)}</p>

          <div class="tpl-details-price-box">
            <span class="tpl-details-price-inr">${formatINR(tpl.price)}</span>
            <span class="tpl-details-price-usd">$${Number(tpl.priceUSD || 0)} USD &bull; One-time license</span>
          </div>

          <div class="tpl-details-actions">
            ${
              isComingSoon
                ? `<a href="/#contact" class="tpl-details-buy">Request Early Access →</a>`
                : `<a href="${buyUrl}" class="tpl-details-buy">Buy Template →</a>`
            }
            <a href="${previewUrl}" class="tpl-details-preview">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              Live Preview
            </a>
          </div>

          <div class="tpl-details-meta">
            <div class="tpl-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
                <line x1="12" y1="18" x2="12.01" y2="18"></line>
              </svg>
              <strong>Responsive:</strong>
              <span>${tpl.responsive ? 'Desktop, Tablet & Mobile Ready' : 'Desktop'}</span>
            </div>
            <div class="tpl-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <strong>Pages:</strong>
              <span>${(tpl.pages || []).length} Included Pages</span>
            </div>
            <div class="tpl-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
              <strong>Status:</strong>
              <span>${isComingSoon ? 'Coming Soon' : 'Available for Instant Delivery'}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="tpl-details-sections">
        <div class="tpl-details-section-card">
          <h3>Included Features &amp; Sections</h3>
          <ul class="tpl-feature-list">${featuresHtml}</ul>
        </div>

        <div style="display:flex;flex-direction:column;gap:2rem;">
          <div class="tpl-details-section-card">
            <h3>Technologies Used</h3>
            <div class="tpl-tech-list">${techHtml}</div>
          </div>

          <div class="tpl-details-section-card">
            <h3>Pages Included (${(tpl.pages || []).length})</h3>
            <ul class="tpl-pages-list">${pagesHtml}</ul>
          </div>
        </div>
      </div>
    `;

    // Gallery thumbnail switcher
    const mainImg = document.getElementById('detailsMainImg');
    const thumbsWrap = document.getElementById('detailsThumbs');
    if (mainImg && thumbsWrap) {
      thumbsWrap.addEventListener('click', (e) => {
        const thumb = e.target.closest('.tpl-details-thumb');
        if (!thumb) return;
        mainImg.src = thumb.dataset.src;
        thumbsWrap.querySelectorAll('.tpl-details-thumb').forEach((t) => t.classList.toggle('active', t === thumb));
      });
    }
  }

  function initSharedChrome() {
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

    const scrollProgress = document.getElementById('scrollProgress');
    const scrollTopBtn = document.getElementById('scrollTop');
    const siteHeader = document.querySelector('.site-header');

    window.addEventListener(
      'scroll',
      () => {
        const scrollY = window.scrollY || window.pageYOffset;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && docHeight > 0) {
          scrollProgress.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
        }
        if (scrollTopBtn) scrollTopBtn.classList.toggle('visible', scrollY > 400);
        if (siteHeader) siteHeader.classList.toggle('scrolled', scrollY > 20);
      },
      { passive: true }
    );

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    initSharedChrome();
    renderDetails(findTemplate());
  });
})();
