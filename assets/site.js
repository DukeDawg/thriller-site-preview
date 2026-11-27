(() => {
  // Mobile nav toggle
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav-links]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Local prototype form feedback (no live submission)
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = form.getAttribute('data-demo-form');
      const status = form.querySelector('[data-form-status]');
      if (!status) return;
      if (kind === 'newsletter') {
        status.textContent = 'Design preview only: this form will connect to MailerLite and deliver the free short story via BookFunnel.';
      } else {
        status.textContent = 'Design preview only: this contact form will connect to Cloudflare Turnstile and your pen-name inbox at launch.';
      }
      status.classList.add('is-visible');
    });
  });

  // Excerpt modal on Books page
  const modal = document.querySelector('[data-excerpt-modal]');
  if (modal) {
    document.querySelectorAll('[data-open-excerpt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.hidden = false;
        document.body.style.overflow = 'hidden';
      });
    });
    modal.querySelectorAll('[data-close-excerpt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.hidden = true;
        document.body.style.overflow = '';
      });
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.hidden = true;
        document.body.style.overflow = '';
      }
    });
  }
})();
