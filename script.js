// script.js (invariato nella logica, compatibile con la nuova UI)
(function () {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Footer year
  const yearEl = $('[data-js="year"]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile navigation (hamburger)
  const navToggle = $('[data-js="nav-toggle"]');
  const navPanel = $('[data-js="nav-panel"]');
  const navOverlay = $('[data-js="nav-overlay"]');
  const navLinks = $$('.nav-list a');

  const isDesktop = () => window.matchMedia('(min-width: 920px)').matches;

  function openNav() {
    document.body.classList.add('nav-open');
    navToggle?.setAttribute('aria-expanded', 'true');
    navToggle?.setAttribute('aria-label', 'Chiudi menu');
    navPanel?.setAttribute('data-state', 'open');

    if (navOverlay) {
      navOverlay.hidden = false;
      requestAnimationFrame(() => navOverlay.classList.add('is-visible'));
    }

    const firstLink = navPanel?.querySelector('.nav-list a');
    if (firstLink instanceof HTMLElement) firstLink.focus();
  }

  function closeNav() {
    document.body.classList.remove('nav-open');
    navToggle?.setAttribute('aria-expanded', 'false');
    navToggle?.setAttribute('aria-label', 'Apri menu');
    navPanel?.setAttribute('data-state', 'closed');

    if (navOverlay) {
      navOverlay.classList.remove('is-visible');
      window.setTimeout(() => {
        navOverlay.hidden = true;
      }, 210);
    }

    if (!isDesktop() && navToggle instanceof HTMLElement) {
      navToggle.focus();
    }
  }

  function toggleNav() {
    const isOpen = document.body.classList.contains('nav-open');
    if (isOpen) closeNav();
    else openNav();
  }

  if (navToggle && navPanel && navOverlay) {
    navToggle.addEventListener('click', toggleNav);
    navOverlay.addEventListener('click', closeNav);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
        closeNav();
      }
    });

    navLinks.forEach((a) => {
      a.addEventListener('click', () => {
        if (!isDesktop()) closeNav();
      });
    });

    window.addEventListener('resize', () => {
      if (isDesktop()) {
        navOverlay.hidden = true;
        navOverlay.classList.remove('is-visible');
        document.body.classList.remove('nav-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Apri menu');
        navPanel.setAttribute('data-state', 'closed');
      }
    });
  }

  // FAQ Accordion (accessible + animated)
  const triggers = $$('[data-accordion="trigger"]');

  function getPanel(trigger) {
    const id = trigger.getAttribute('aria-controls');
    if (!id) return null;
    return document.getElementById(id);
  }

  function setAccordion(trigger, open) {
    const panel = getPanel(trigger);
    if (!panel) return;

    const inner = panel.querySelector('.accordion-panel__inner');

    if (open) {
      triggers.forEach((t) => {
        if (t !== trigger) setAccordion(t, false);
      });

      trigger.setAttribute('aria-expanded', 'true');
      panel.hidden = false;

      const targetHeight = inner ? inner.scrollHeight : panel.scrollHeight;
      panel.style.maxHeight = `${targetHeight}px`;
    } else {
      trigger.setAttribute('aria-expanded', 'false');

      if (panel.hidden) {
        panel.style.maxHeight = '0px';
        return;
      }

      const currentHeight = panel.scrollHeight;
      panel.style.maxHeight = `${currentHeight}px`;

      requestAnimationFrame(() => {
        panel.style.maxHeight = '0px';
      });

      const onEnd = (e) => {
        if (e.propertyName !== 'max-height') return;
        panel.hidden = true;
        panel.removeEventListener('transitionend', onEnd);
      };
      panel.addEventListener('transitionend', onEnd);
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      setAccordion(trigger, !expanded);
    });
  });

  window.addEventListener('resize', () => {
    triggers.forEach((trigger) => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      if (!expanded) return;
      const panel = getPanel(trigger);
      if (!panel) return;

      const inner = panel.querySelector('.accordion-panel__inner');
      const targetHeight = inner ? inner.scrollHeight : panel.scrollHeight;
      panel.style.maxHeight = `${targetHeight}px`;
    });
  });

  // Demo form: prevent submit (static site)
  const form = document.querySelector('form[aria-label^="Modulo contatti"]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      alert("Demo: invio non attivo. Contatta PamEly's Dream via telefono o email.");
    });
  }
})();
