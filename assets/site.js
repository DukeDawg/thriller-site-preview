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

  // Interactive Oregon Case Map switcher
  const caseData = {
    'case-01': {
      accent: 'red',
      coords: '44.91° N, 123.74° W · TOLAN COUNTY, COAST RANGE',
      title: 'Case 01: The Subscriber',
      sub: 'Book One (Working Title) · Full-Length Thriller',
      body: 'Forty living residents receive finished obituaries in the morning mail. Thirty-one years ago, the exact same mailing ended with seven dead and zero arrests. Called in from Salem, Caleb North and Evan Lear walk into a rain-soaked timber county where the killer knows every family, every patrol change, and every blind spot.',
      meta: [
        ['Setting', 'Coast Range timber towns, October into November'],
        ['Status', 'In Development · Flagship Series Debut'],
        ['Pace', 'Short chapters · Detective & killer perspectives']
      ],
      ctaText: 'Explore Book One',
      ctaHref: 'books.html#book-one',
      ctaClass: 'btn btn-primary'
    },
    'case-00': {
      accent: 'amber',
      coords: '44.94° N, 123.03° W · SALEM HQ, WILLAMETTE VALLEY',
      title: 'Case Zero: The First Call',
      sub: 'Free Prequel Short Story · Exclusive for Subscribers',
      body: 'Before Tolan County. Before the forty obituaries. On a freezing November night outside Salem, a local crime scene turns into a trap—and a young state investigator spots the one detail everyone else stepped past. Built to read in one sitting with zero spoilers for Book One.',
      meta: [
        ['Length', '18-minute standalone prequel read'],
        ['Delivery', 'Instant via BookFunnel (Kindle, Apple, Kobo, PDF)'],
        ['Price', 'Free for readers on the list']
      ],
      ctaText: 'Claim Case Zero Free',
      ctaHref: 'free-story.html',
      ctaClass: 'btn btn-amber'
    },
    'case-02': {
      accent: 'rain',
      coords: '42.33° N, 122.87° W · SOUTHERN OREGON [CLASSIFIED]',
      title: 'Case 02: Next Investigation',
      sub: 'Book Two · Coming Soon to the Oregon Board',
      body: 'Oregon State Police Major Crimes covers the entire state. A fresh case pulls Caleb North south into unfamiliar territory—and brings buried threads from his own past back to the surface. Join the reader list for the first title and cover reveal.',
      meta: [
        ['Jurisdiction', 'Statewide Oregon Major Crimes'],
        ['Status', 'Coming Next · Launch alerts via email list'],
        ['Access', 'First look goes to Case Zero subscribers']
      ],
      ctaText: 'Get Launch Alert',
      ctaHref: 'free-story.html',
      ctaClass: 'btn btn-ghost'
    }
  };

  const dossier = document.querySelector('[data-case-dossier]');
  if (dossier) {
    const selectCase = (id) => {
      const item = caseData[id];
      if (!item) return;
      dossier.setAttribute('data-accent', item.accent);
      dossier.querySelector('[data-d-coords]').textContent = item.coords;
      dossier.querySelector('[data-d-title]').textContent = item.title;
      dossier.querySelector('[data-d-sub]').textContent = item.sub;
      dossier.querySelector('[data-d-body]').textContent = item.body;
      const ul = dossier.querySelector('[data-d-meta]');
      ul.innerHTML = item.meta.map(([k, v]) => `<li><strong>${k}</strong> ${v}</li>`).join('');
      const cta = dossier.querySelector('[data-d-cta]');
      cta.textContent = item.ctaText;
      cta.setAttribute('href', item.ctaHref);
      cta.className = item.ctaClass;

      document.querySelectorAll('[data-case-pin]').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-case-pin') === id);
      });
      document.querySelectorAll('[data-case-tab]').forEach((el) => {
        const active = el.getAttribute('data-case-tab') === id;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    };

    document.querySelectorAll('[data-case-pin]').forEach((pin) => {
      pin.addEventListener('click', () => selectCase(pin.getAttribute('data-case-pin')));
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectCase(pin.getAttribute('data-case-pin'));
        }
      });
    });
    document.querySelectorAll('[data-case-tab]').forEach((tab) => {
      tab.addEventListener('click', () => selectCase(tab.getAttribute('data-case-tab')));
    });
  }

  // In-page 60-Second Teaser Drawer on Homepage
  document.querySelectorAll('[data-teaser-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const drawer = targetId ? document.getElementById(targetId) : null;
      if (!drawer) return;
      const opening = drawer.hidden;
      drawer.hidden = !opening;
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      btn.textContent = opening ? 'Close Teaser' : 'Read a 60-Second Teaser';
    });
  });

  // Placeholder form feedback (replaced by MailerLite + Cloudflare Pages Function at launch)
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const kind = form.getAttribute('data-demo-form');
      const status = form.querySelector('[data-form-status]');
      if (!status) return;
      if (kind === 'newsletter') {
        status.textContent = 'Preview mode: connect MailerLite + BookFunnel at launch to deliver Case Zero automatically.';
      } else {
        status.textContent = 'Preview mode: connect Cloudflare Turnstile + your pen-name inbox at launch.';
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
