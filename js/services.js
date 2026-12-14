/* ==========================================================================
   NEXVEDA — HOME SERVICES SECTION
   - Tab rail switches the service panel (click + arrow keys)
   - Any link with data-service="<slug>" pre-selects that service in the
     contact form and scrolls to it
   - /?service=<slug>#contact (used by service pages) does the same on load
   ========================================================================== */
(() => {
  const root = document.querySelector('[data-svx]');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activate = () => {};

  /* ---------- Tabs ---------- */
  if (root) {
    root.classList.add('svx-js');
    const tabs = [...root.querySelectorAll('[data-svx-tab]')];
    const panels = [...root.querySelectorAll('[data-svx-panel]')];

    activate = (slug, focus, scrollRail = true) => {
      tabs.forEach((tab) => {
        const on = tab.dataset.svxTab === slug;
        tab.classList.toggle('is-active', on);
        tab.setAttribute('aria-selected', String(on));
        tab.tabIndex = on ? 0 : -1;
        if (on && focus) tab.focus();
        if (on && scrollRail && window.innerWidth <= 900) {
          tab.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest', inline: 'center' });
        }
      });
      panels.forEach((panel) => panel.classList.toggle('is-active', panel.dataset.svxPanel === slug));
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => activate(tab.dataset.svxTab));
      tab.addEventListener('keydown', (e) => {
        const keys = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
        if (e.key in keys) {
          e.preventDefault();
          const next = tabs[(i + keys[e.key] + tabs.length) % tabs.length];
          activate(next.dataset.svxTab, true);
        } else if (e.key === 'Home' || e.key === 'End') {
          e.preventDefault();
          activate(tabs[e.key === 'Home' ? 0 : tabs.length - 1].dataset.svxTab, true);
        }
      });
    });
  }

  /* ---------- Pre-select a service in the contact form ---------- */
  const form = document.getElementById('contactForm');

  // "Other" shows a short text box so the visitor can say what they need
  const otherBox = form && form.querySelector('input[name="services"][value="other"]');
  const otherGroup = document.getElementById('otherServiceGroup');
  const otherInput = document.getElementById('otherServiceInput');
  const syncOther = (focus) => {
    if (!otherBox || !otherGroup) return;
    otherGroup.hidden = !otherBox.checked;
    if (!otherBox.checked && otherInput) otherInput.value = '';
    if (otherBox.checked && focus && otherInput) otherInput.focus({ preventScroll: true });
  };
  if (otherBox) otherBox.addEventListener('change', () => syncOther(true));
  if (form) form.addEventListener('reset', () => setTimeout(() => syncOther(false), 0));
  const selectService = (slug) => {
    if (!form || !slug) return false;
    const box = form.querySelector(`input[name="services"][value="${CSS.escape(slug)}"]`);
    if (!box) return false;
    box.checked = true;
    syncOther(false);
    return true;
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-service]');
    if (!link) return;
    selectService(link.dataset.service);
  });

  const params = new URLSearchParams(window.location.search);
  const fromUrl = params.get('service');
  if (fromUrl && /^[a-z-]{2,30}$/.test(fromUrl) && selectService(fromUrl)) {
    // Also open the matching panel so the visitor sees context if they scroll up
    activate(fromUrl, false, false);
    // Clean the URL so a refresh or share doesn't keep re-selecting
    if (window.history.replaceState) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.hash}`);
    }
  }
})();
