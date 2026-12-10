/**
 * Nexveda Technology — Live Template Preview Controller
 * Renders a real live website preview inside an iframe with Desktop/Tablet/Mobile controls.
 * Uses tpl.previewUrl when configured, or generates a live interactive HTML preview via srcdoc.
 */

(function () {
  'use strict';

  const params = new URLSearchParams(window.location.search);
  const slug = params.get('slug');
  const id = params.get('id');

  const titleEl = document.getElementById('previewTitle');
  const backBtn = document.getElementById('previewBack');
  const newTabBtn = document.getElementById('previewNewTab');
  const buyBtn = document.getElementById('previewBuyBtn');
  const frameWrap = document.getElementById('previewFrameWrap');
  const deviceBtns = document.querySelectorAll('.tpl-device-btn');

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

  /**
   * Generates a complete, responsive live HTML website preview for templates
   * that do not yet have a separately hosted previewUrl.
   */
  function buildLiveTemplateHtml(tpl) {
    const catLabel = (typeof TEMPLATE_CATEGORIES !== 'undefined' && TEMPLATE_CATEGORIES[tpl.category]?.label) || tpl.category;
    const featuresHtml = (tpl.features || [])
      .slice(0, 6)
      .map(
        (feat, idx) => `
        <div class="demo-card">
          <div class="demo-card-num">0${idx + 1}</div>
          <h3>${escapeHtml(feat)}</h3>
          <p>Production-ready component crafted with clean semantic markup and modern CSS architecture.</p>
        </div>`
      )
      .join('');

    const pagesHtml = (tpl.pages || [])
      .map((p) => `<span class="demo-pill">${escapeHtml(p)}</span>`)
      .join('');

    const techHtml = (tpl.technologies || [])
      .map((t) => `<span class="demo-tech">${escapeHtml(t)}</span>`)
      .join('');

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(tpl.name)} — Live Demo</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, sans-serif;
      background: #060b19;
      color: #f8fafc;
      line-height: 1.6;
    }
    a { color: inherit; text-decoration: none; }
    .demo-nav {
      position: sticky; top: 0; z-index: 50;
      display: flex; align-items: center; justify-content: space-between;
      padding: 1rem 6%;
      background: rgba(6, 11, 25, 0.85);
      backdrop-filter: blur(14px);
      border-bottom: 1px solid rgba(255,255,255,0.08);
    }
    .demo-brand { font-weight: 800; font-size: 1.15rem; letter-spacing: -0.02em; }
    .demo-brand span { color: #38bdf8; }
    .demo-links { display: flex; gap: 1.6rem; font-size: 0.9rem; color: #94a3b8; }
    .demo-links a:hover { color: #fff; }
    .demo-cta {
      padding: 0.55rem 1.2rem; border-radius: 999px;
      background: linear-gradient(180deg, #3b82f6, #2563eb);
      color: #fff; font-weight: 600; font-size: 0.85rem;
    }
    .demo-hero {
      padding: 5rem 6% 4rem;
      display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 3rem; align-items: center;
      background: radial-gradient(circle at 20% 20%, rgba(59,130,246,0.16), transparent 55%),
                  radial-gradient(circle at 80% 30%, rgba(168,85,247,0.12), transparent 55%);
    }
    .demo-badge {
      display: inline-block; padding: 0.35rem 0.9rem; border-radius: 999px;
      background: rgba(56,189,248,0.12); border: 1px solid rgba(56,189,248,0.28);
      color: #38bdf8; font-size: 0.72rem; font-weight: 700; letter-spacing: 0.1em;
      text-transform: uppercase; margin-bottom: 1.2rem;
    }
    .demo-hero h1 {
      font-size: clamp(2rem, 4vw, 3.2rem);
      font-weight: 900; line-height: 1.1; letter-spacing: -0.03em; margin-bottom: 1rem;
    }
    .demo-hero p { color: #94a3b8; font-size: 1.02rem; margin-bottom: 1.8rem; max-width: 540px; }
    .demo-hero-btns { display: flex; gap: 0.9rem; flex-wrap: wrap; }
    .demo-btn-primary {
      padding: 0.8rem 1.6rem; border-radius: 999px;
      background: linear-gradient(180deg, #3b82f6, #2563eb);
      color: #fff; font-weight: 700; font-size: 0.92rem;
    }
    .demo-btn-sec {
      padding: 0.8rem 1.6rem; border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.18); color: #e2e8f0; font-weight: 600; font-size: 0.92rem;
    }
    .demo-hero-media img {
      width: 100%; border-radius: 18px;
      border: 1px solid rgba(255,255,255,0.12);
      box-shadow: 0 25px 60px rgba(0,0,0,0.5);
    }
    .demo-section { padding: 4rem 6%; }
    .demo-section-title { text-align: center; margin-bottom: 2.5rem; }
    .demo-section-title h2 { font-size: clamp(1.6rem, 3vw, 2.3rem); font-weight: 800; margin-bottom: 0.5rem; }
    .demo-section-title p { color: #94a3b8; max-width: 560px; margin: 0 auto; }
    .demo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.4rem; }
    .demo-card {
      padding: 1.6rem; border-radius: 18px;
      background: rgba(15, 23, 42, 0.7);
      border: 1px solid rgba(255,255,255,0.09);
      transition: transform 0.25s ease, border-color 0.25s ease;
    }
    .demo-card:hover { transform: translateY(-4px); border-color: rgba(56,189,248,0.4); }
    .demo-card-num {
      font-size: 0.78rem; font-weight: 800; color: #38bdf8;
      margin-bottom: 0.6rem; letter-spacing: 0.08em;
    }
    .demo-card h3 { font-size: 1.05rem; margin-bottom: 0.45rem; }
    .demo-card p { font-size: 0.88rem; color: #94a3b8; }
    .demo-meta-bar {
      padding: 2.5rem 6%;
      background: rgba(15, 23, 42, 0.5);
      border-top: 1px solid rgba(255,255,255,0.06);
      border-bottom: 1px solid rgba(255,255,255,0.06);
      display: flex; flex-wrap: wrap; gap: 1.5rem; justify-content: space-between; align-items: center;
    }
    .demo-pills { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .demo-pill, .demo-tech {
      padding: 0.35rem 0.85rem; border-radius: 999px; font-size: 0.78rem; font-weight: 600;
      background: rgba(59,130,246,0.12); border: 1px solid rgba(59,130,246,0.22); color: #60a5fa;
    }
    .demo-footer {
      padding: 2.5rem 6%; text-align: center; color: #64748b; font-size: 0.85rem;
    }
    @media (max-width: 820px) {
      .demo-hero { grid-template-columns: 1fr; padding: 3.5rem 6% 3rem; }
      .demo-links { display: none; }
    }
  </style>
</head>
<body>
  <nav class="demo-nav">
    <div class="demo-brand">${escapeHtml(tpl.name.split('—')[0].trim())}<span>.</span></div>
    <div class="demo-links">
      <a href="#features">Features</a>
      <a href="#pages">Pages</a>
      <a href="#tech">Stack</a>
    </div>
    <a href="#features" class="demo-cta">Get Started</a>
  </nav>

  <section class="demo-hero">
    <div>
      <span class="demo-badge">${escapeHtml(catLabel)} Template</span>
      <h1>${escapeHtml(tpl.name)}</h1>
      <p>${escapeHtml(tpl.longDesc || tpl.description)}</p>
      <div class="demo-hero-btns">
        <a href="#features" class="demo-btn-primary">Explore Features</a>
        <a href="#pages" class="demo-btn-sec">Included Pages</a>
      </div>
    </div>
    <div class="demo-hero-media">
      <img src="${escapeHtml(tpl.thumbnail)}" alt="${escapeHtml(tpl.name)}" />
    </div>
  </section>

  <section class="demo-section" id="features">
    <div class="demo-section-title">
      <h2>Key Sections &amp; Features</h2>
      <p>Every block is responsive, accessible, and ready for production customization.</p>
    </div>
    <div class="demo-grid">${featuresHtml}</div>
  </section>

  <section class="demo-meta-bar" id="pages">
    <div>
      <strong style="display:block;margin-bottom:0.5rem;">Included Pages</strong>
      <div class="demo-pills">${pagesHtml}</div>
    </div>
    <div id="tech">
      <strong style="display:block;margin-bottom:0.5rem;">Technologies</strong>
      <div class="demo-pills">${techHtml}</div>
    </div>
  </section>

  <footer class="demo-footer">
    Interactive Template Preview &bull; Designed by Nexveda Technology
  </footer>
</body>
</html>`;
  }

  function renderPreview(tpl) {
    if (!tpl) {
      if (titleEl) titleEl.textContent = 'Template Not Found';
      if (frameWrap) {
        frameWrap.innerHTML = `
          <div class="tpl-no-preview">
            <h3>Template not found</h3>
            <p>The requested template could not be located. Return to the marketplace to browse all templates.</p>
          </div>`;
      }
      return;
    }

    document.title = `${tpl.name} — Live Preview | Nexveda Technology`;
    if (titleEl) titleEl.textContent = tpl.name;
    if (backBtn) backBtn.href = `/templates/details.html?slug=${encodeURIComponent(tpl.slug)}`;
    if (buyBtn) {
      if (tpl.status === 'coming-soon') {
        buyBtn.textContent = 'Coming Soon';
        buyBtn.href = `/templates/details.html?slug=${encodeURIComponent(tpl.slug)}`;
      } else {
        buyBtn.href = `/templates/checkout.html?slug=${encodeURIComponent(tpl.slug)}`;
      }
    }

    const iframe = document.createElement('iframe');
    iframe.title = `${tpl.name} Live Preview`;
    iframe.setAttribute('loading', 'eager');

    if (tpl.previewUrl && tpl.previewUrl.trim()) {
      iframe.src = tpl.previewUrl.trim();
      if (newTabBtn) {
        newTabBtn.href = tpl.previewUrl.trim();
        newTabBtn.style.display = 'inline-flex';
      }
    } else {
      const html = buildLiveTemplateHtml(tpl);
      iframe.srcdoc = html;
      if (newTabBtn) {
        const blob = new Blob([html], { type: 'text/html' });
        newTabBtn.href = URL.createObjectURL(blob);
        newTabBtn.style.display = 'inline-flex';
      }
    }

    if (frameWrap) {
      frameWrap.innerHTML = '';
      frameWrap.appendChild(iframe);
    }
  }

  function initDeviceControls() {
    deviceBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const device = btn.dataset.device || 'desktop';
        deviceBtns.forEach((b) => b.classList.toggle('active', b === btn));
        if (frameWrap) {
          frameWrap.classList.remove('desktop', 'tablet', 'mobile');
          if (device !== 'desktop') {
            frameWrap.classList.add(device);
          }
        }
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const tpl = findTemplate();
    renderPreview(tpl);
    initDeviceControls();
  });
})();
