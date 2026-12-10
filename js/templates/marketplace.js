/**
 * Nexveda Technology — Templates Marketplace Logic
 * Handles search, category filtering, sorting, card rendering, and shared UI controls.
 */

(function () {
  'use strict';

  const searchInput = document.getElementById('tplSearch');
  const categoryFiltersEl = document.getElementById('tplCategoryFilters');
  const sortSelect = document.getElementById('tplSort');
  const resultsInfoEl = document.getElementById('tplResultsInfo');
  const gridEl = document.getElementById('tplGrid');
  const templateCountEl = document.getElementById('templateCount');

  let activeCategory = 'all';
  let searchQuery = '';
  let sortBy = 'newest';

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

  function renderCategoryFilters() {
    if (!categoryFiltersEl || typeof TEMPLATE_CATEGORIES === 'undefined') return;

    const buttonsHtml = Object.entries(TEMPLATE_CATEGORIES)
      .map(([key, cat]) => {
        const isActive = key === activeCategory ? ' active' : '';
        return `<button type="button" class="tpl-cat-btn${isActive}" data-category="${escapeHtml(key)}">${escapeHtml(cat.label)}</button>`;
      })
      .join('');

    categoryFiltersEl.innerHTML = buttonsHtml;

    categoryFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.tpl-cat-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category || 'all';
      categoryFiltersEl.querySelectorAll('.tpl-cat-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
      renderTemplates();
    });
  }

  function getFilteredAndSortedTemplates() {
    if (typeof TEMPLATES === 'undefined' || !Array.isArray(TEMPLATES)) return [];

    const q = searchQuery.trim().toLowerCase();

    const filtered = TEMPLATES.filter((tpl) => {
      const matchesCategory = activeCategory === 'all' || tpl.category === activeCategory;
      if (!matchesCategory) return false;

      if (!q) return true;
      const haystack = [
        tpl.name,
        tpl.description,
        tpl.category,
        (TEMPLATE_CATEGORIES[tpl.category] || {}).label || '',
        ...(tpl.technologies || [])
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'popular':
        sorted.sort((a, b) => {
          if (Boolean(b.popular) !== Boolean(a.popular)) return b.popular ? 1 : -1;
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        });
        break;
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'name-az':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        break;
    }

    return sorted;
  }

  function renderTemplates() {
    if (!gridEl) return;

    const list = getFilteredAndSortedTemplates();
    const total = typeof TEMPLATES !== 'undefined' ? TEMPLATES.length : 0;

    if (templateCountEl) {
      templateCountEl.textContent = String(total);
    }

    if (resultsInfoEl) {
      const catLabel = (TEMPLATE_CATEGORIES[activeCategory] || {}).label || 'All Templates';
      resultsInfoEl.innerHTML = `Showing <strong>${list.length}</strong> of <strong>${total}</strong> templates${
        activeCategory !== 'all' ? ` in <strong>${escapeHtml(catLabel)}</strong>` : ''
      }${searchQuery.trim() ? ` matching "<strong>${escapeHtml(searchQuery.trim())}</strong>"` : ''}`;
    }

    if (list.length === 0) {
      gridEl.innerHTML = `
        <div class="tpl-empty">
          <div class="tpl-empty-icon">◈</div>
          <h3>No matching templates found</h3>
          <p>Try adjusting your search keywords or switching to a different category.</p>
          <button type="button" class="tpl-reset-btn" id="tplResetFilters">Reset Filters</button>
        </div>
      `;
      const resetBtn = document.getElementById('tplResetFilters');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          activeCategory = 'all';
          searchQuery = '';
          sortBy = 'newest';
          if (searchInput) searchInput.value = '';
          if (sortSelect) sortSelect.value = 'newest';
          renderCategoryFilters();
          renderTemplates();
        });
      }
      return;
    }

    gridEl.innerHTML = list
      .map((tpl) => {
        const catLabel = (TEMPLATE_CATEGORIES[tpl.category] || {}).label || tpl.category;
        const isComingSoon = tpl.status === 'coming-soon';
        const badges = [];
        if (tpl.popular) badges.push('<span class="tpl-badge popular">Popular</span>');
        if (tpl.isNew) badges.push('<span class="tpl-badge new">New</span>');
        if (isComingSoon) badges.push('<span class="tpl-badge coming-soon">Coming Soon</span>');

        const techTags = (tpl.technologies || [])
          .slice(0, 4)
          .map((tech) => `<span class="tpl-tech-tag">${escapeHtml(tech)}</span>`)
          .join('');

        const previewUrl = `/templates/preview.html?slug=${encodeURIComponent(tpl.slug)}`;
        const detailsUrl = `/templates/details.html?slug=${encodeURIComponent(tpl.slug)}`;
        const buyUrl = `/templates/checkout.html?slug=${encodeURIComponent(tpl.slug)}`;

        return `
          <article class="tpl-card" data-slug="${escapeHtml(tpl.slug)}">
            <div class="tpl-card-thumb">
              ${badges.length ? `<div class="tpl-card-badges">${badges.join('')}</div>` : ''}
              <img src="${escapeHtml(tpl.thumbnail)}" alt="${escapeHtml(tpl.name)}" loading="lazy" />
              <div class="tpl-card-overlay">
                <a href="${previewUrl}" class="tpl-overlay-btn preview-btn">
                  Live Preview
                </a>
                <a href="${detailsUrl}" class="tpl-overlay-btn details-btn">
                  View Details
                </a>
              </div>
            </div>
            <div class="tpl-card-body">
              <div class="tpl-card-category">${escapeHtml(catLabel)}</div>
              <h2 class="tpl-card-name">${escapeHtml(tpl.name)}</h2>
              <p class="tpl-card-desc">${escapeHtml(tpl.description)}</p>
              <div class="tpl-card-tech">${techTags}</div>
              <div class="tpl-card-footer">
                <div class="tpl-price">
                  <span class="tpl-price-inr">${formatINR(tpl.price)}</span>
                  <span class="tpl-price-usd">$${Number(tpl.priceUSD || 0)} USD</span>
                </div>
                ${
                  isComingSoon
                    ? `<a href="${detailsUrl}" class="tpl-buy-btn" style="background:rgba(100,116,139,0.25);box-shadow:none;">Notify Me</a>`
                    : `<a href="${buyUrl}" class="tpl-buy-btn">Buy Template →</a>`
                }
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function initSharedChrome() {
    // Mobile Navigation Drawer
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

    // Scroll Progress & Scroll-To-Top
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
        if (scrollTopBtn) {
          scrollTopBtn.classList.toggle('visible', scrollY > 400);
        }
        if (siteHeader) {
          siteHeader.classList.toggle('scrolled', scrollY > 20);
        }
      },
      { passive: true }
    );

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }

  // Initialize
  document.addEventListener('DOMContentLoaded', () => {
    initSharedChrome();
    renderCategoryFilters();
    renderTemplates();

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderTemplates();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortBy = e.target.value || 'newest';
        renderTemplates();
      });
    }
  });
})();
