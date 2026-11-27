(() => {
  // Mobile nav toggle
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Placeholder form feedback (replaced by MailerLite + Cloudflare Pages Function at launch)
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = form.getAttribute('data-demo-form');
      const status = form.querySelector('[data-form-status]');
      if (!status) return;
      if (kind === 'newsletter') {
        status.textContent = 'Placeholder form: connect MailerLite + BookFunnel before launch to deliver the free short story automatically.';
      } else {
        status.textContent = 'Placeholder form: connect Cloudflare Turnstile + your pen-name inbox endpoint before launch.';
      }
      status.classList.add('is-visible');
    });
  });

  // Excerpt modal on Books page (supports Escape key + backdrop click)
  const modal = document.querySelector('[data-excerpt-modal]');
  if (modal) {
    const closeModal = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
    };
    document.querySelectorAll('[data-open-excerpt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
    modal.querySelectorAll('[data-close-excerpt]').forEach((btn) => {
      btn.addEventListener('click', closeModal);
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }
})();
