/**
 * Nexveda Technology — Template Checkout / Purchase Inquiry Controller
 * Ready for Razorpay or Stripe integration. Currently routes purchase requests
 * through the backend /api/contact endpoint without fake payment processing.
 */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const id = params.get('id');
  const mainEl = document.getElementById('checkoutMain');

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

  function renderCheckout(tpl) {
    if (!mainEl) return;

    if (!tpl) {
      mainEl.innerHTML = `
        <div class="tpl-empty">
          <div class="tpl-empty-icon">◈</div>
          <h3>Template Not Found</h3>
          <p>Please select a template from the marketplace to continue.</p>
          <a href="templates.html" class="tpl-reset-btn">← Back to Templates</a>
        </div>
      `;
      return;
    }

    document.title = `Purchase ${tpl.name} — Nexveda Technology`;
    const catLabel = (typeof TEMPLATE_CATEGORIES !== 'undefined' && TEMPLATE_CATEGORIES[tpl.category]?.label) || tpl.category;
    const detailsUrl = `template-details.html?slug=${encodeURIComponent(tpl.slug)}`;
    const previewUrl = `template-preview.html?slug=${encodeURIComponent(tpl.slug)}`;

    mainEl.innerHTML = `
      <nav class="tpl-details-breadcrumb" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span>/</span>
        <a href="templates.html">Templates</a>
        <span>/</span>
        <a href="${detailsUrl}">${escapeHtml(tpl.name)}</a>
        <span>/</span>
        <span>Checkout</span>
      </nav>

      <div class="tpl-checkout-grid">
        <div class="tpl-checkout-summary">
          <h2>Order Summary</h2>

          <div class="tpl-checkout-item">
            <img src="${escapeHtml(tpl.thumbnail)}" alt="${escapeHtml(tpl.name)}" />
            <div class="tpl-checkout-item-info">
              <span class="tpl-card-category">${escapeHtml(catLabel)}</span>
              <h3>${escapeHtml(tpl.name)}</h3>
              <p>Commercial single-site license &bull; Full source code &amp; documentation</p>
              <div style="display:flex;gap:0.8rem;font-size:0.82rem;">
                <a href="${previewUrl}" style="color:var(--accent);">Live Preview →</a>
                <a href="${detailsUrl}" style="color:var(--muted);">View Details</a>
              </div>
            </div>
          </div>

          <div class="tpl-checkout-price-row">
            <span>Template License</span>
            <span>${formatINR(tpl.price)} ($${Number(tpl.priceUSD || 0)} USD)</span>
          </div>
          <div class="tpl-checkout-price-row">
            <span>Documentation &amp; Setup Guide</span>
            <span style="color:#10b981;">Included</span>
          </div>
          <div class="tpl-checkout-price-row">
            <span>6 Months Email Support</span>
            <span style="color:#10b981;">Included</span>
          </div>
          <div class="tpl-checkout-price-row total">
            <span>Total</span>
            <span>${formatINR(tpl.price)} ($${Number(tpl.priceUSD || 0)} USD)</span>
          </div>

          <div class="tpl-payment-methods">
            <span class="tpl-pay-badge">UPI / Razorpay Ready</span>
            <span class="tpl-pay-badge">Stripe / International Cards</span>
            <span class="tpl-pay-badge">Bank Transfer</span>
          </div>
        </div>

        <div class="tpl-checkout-form-wrap">
          <form class="tpl-checkout-form" id="tplCheckoutForm" novalidate>
            <h2>Request Purchase &amp; Delivery</h2>
            <p>
              Online instant payment gateway (Razorpay / Stripe) is being finalized.
              Submit your details below and our team will send your invoice, payment link, and source files directly to your email.
            </p>

            <div style="position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden;" aria-hidden="true">
              <label for="tplWebsite">Leave empty</label>
              <input type="text" id="tplWebsite" name="website" tabindex="-1" autocomplete="off" />
            </div>

            <div class="tpl-form-group">
              <label for="tplBuyerName">Full Name *</label>
              <input type="text" id="tplBuyerName" name="name" required maxlength="100" placeholder="e.g. Rohan Sharma" />
            </div>

            <div class="tpl-form-group">
              <label for="tplBuyerEmail">Email Address (for file delivery) *</label>
              <input type="email" id="tplBuyerEmail" name="email" required maxlength="254" placeholder="you@company.com" />
            </div>

            <div class="tpl-form-group">
              <label for="tplBuyerPhone">Phone / WhatsApp Number</label>
              <input type="tel" id="tplBuyerPhone" name="phone" maxlength="30" placeholder="+91 98765 43210" />
            </div>

            <div class="tpl-form-group">
              <label for="tplBuyerNotes">Notes / Customization Request (Optional)</label>
              <textarea id="tplBuyerNotes" name="notes" maxlength="2000" placeholder="Preferred payment method (UPI / Card / Wire) or any customization requirements..."></textarea>
            </div>

            <button type="submit" class="tpl-checkout-submit" id="tplCheckoutSubmit">
              Request Purchase Link →
            </button>

            <p class="form-message" id="tplCheckoutMsg" aria-live="polite" style="margin-top:1rem;"></p>

            <p class="tpl-checkout-note">
              Need immediate assistance? <a href="https://wa.me/919824999054" target="_blank" rel="noopener noreferrer" style="color:var(--accent);">Message us on WhatsApp</a>
            </p>
          </form>
        </div>
      </div>
    `;

    const form = document.getElementById('tplCheckoutForm');
    const submitBtn = document.getElementById('tplCheckoutSubmit');
    const msgEl = document.getElementById('tplCheckoutMsg');

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (msgEl) {
          msgEl.textContent = '';
          msgEl.className = 'form-message';
        }

        const name = (document.getElementById('tplBuyerName')?.value || '').trim();
        const email = (document.getElementById('tplBuyerEmail')?.value || '').trim();
        const phone = (document.getElementById('tplBuyerPhone')?.value || '').trim();
        const notes = (document.getElementById('tplBuyerNotes')?.value || '').trim();
        const website = (document.getElementById('tplWebsite')?.value || '').trim();

        if (name.length < 2) {
          if (msgEl) {
            msgEl.textContent = 'Please enter your full name.';
            msgEl.classList.add('error');
          }
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          if (msgEl) {
            msgEl.textContent = 'Please enter a valid email address.';
            msgEl.classList.add('error');
          }
          return;
        }

        const originalText = submitBtn ? submitBtn.textContent : '';
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Submitting Request...';
        }

        const composedMessage = [
          `Template Purchase Inquiry: ${tpl.name} (${tpl.id})`,
          `Price: ${formatINR(tpl.price)} / $${Number(tpl.priceUSD || 0)} USD`,
          notes ? `Notes: ${notes}` : ''
        ]
          .filter(Boolean)
          .join('\n');

        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              name,
              email,
              phone,
              message: composedMessage,
              website
            })
          });
          const data = await res.json();

          if (!res.ok || !data.success) {
            throw new Error(data.message || 'Unable to submit request.');
          }

          if (msgEl) {
            msgEl.textContent = 'Purchase inquiry received! We will email you the payment link and template delivery details shortly.';
            msgEl.classList.add('success');
          }
          form.reset();
        } catch (err) {
          if (msgEl) {
            msgEl.textContent = err.message || 'Something went wrong. Please contact us via email or WhatsApp.';
            msgEl.classList.add('error');
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }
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
    renderCheckout(findTemplate());
  });
})();
