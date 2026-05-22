    /**
     * createCard({ title, price, period, priceNote, desc, features, ctaLabel, ctaStyle, badge, featured })
     * → returns an HTMLElement ready to append to any container.
     *
     * @param {Object}   config
     * @param {string}   config.title       — Plan name
     * @param {string}   config.price       — e.g. "$9.99" or "Custom"
     * @param {string}   [config.period]    — e.g. "/month"
     * @param {string}   [config.priceNote] — sub-price line, e.g. "Billed annually"
     * @param {string}   [config.desc]      — Short plan description
     * @param {Array}    config.features    — [{label, included}] objects
     * @param {string}   [config.ctaLabel]  — Button text (default "Get started")
     * @param {string}   [config.ctaStyle]  — "primary" | "secondary"
     * @param {string}   [config.badge]     — Optional badge text
     * @param {boolean}  [config.featured]  — Adds featured border ring
     * @param {Function} [config.onCta]     — Button click handler
     */
    function createCard({
      title      = 'Plan',
      price      = 'Free',
      period     = '',
      priceNote  = '',
      desc       = '',
      features   = [],
      ctaLabel   = 'Get started',
      ctaStyle   = 'primary',
      badge      = '',
      featured   = false,
      onCta      = () => alert(`CTA clicked: ${title}`)
    } = {}) {
      const card = document.createElement('div');
      card.className = 'card' + (featured ? ' featured' : '');

      if (badge) {
        const b = document.createElement('span');
        b.className = 'card-badge';
        b.textContent = badge;
        card.appendChild(b);
      }

      const titleEl = document.createElement('h2');
      titleEl.className = 'card-title';
      titleEl.textContent = title;
      card.appendChild(titleEl);

      if (desc) {
        const descEl = document.createElement('p');
        descEl.className = 'card-desc';
        descEl.textContent = desc;
        card.appendChild(descEl);
      }

      const priceEl = document.createElement('p');
      priceEl.className = 'card-price';
      priceEl.innerHTML = price + (period ? `<span> ${period}</span>` : '');
      card.appendChild(priceEl);

      if (priceNote) {
        const noteEl = document.createElement('p');
        noteEl.className = 'card-price-note';
        noteEl.textContent = priceNote;
        card.appendChild(noteEl);
      }

      card.appendChild(Object.assign(document.createElement('div'), { className: 'card-divider' }));

      const featLabel = document.createElement('p');
      featLabel.className = 'card-features-label';
      featLabel.textContent = 'What\'s included';
      card.appendChild(featLabel);

      const ul = document.createElement('ul');
      ul.className = 'card-features';
      features.forEach(({ label, included = true }) => {
        const li = document.createElement('li');
        if (!included) li.classList.add('missing');
        li.textContent = label;
        ul.appendChild(li);
      });
      card.appendChild(ul);

      const btn = document.createElement('button');
      btn.className = `card-btn ${ctaStyle}`;
      btn.textContent = ctaLabel;
      btn.addEventListener('click', onCta);
      card.appendChild(btn);

      return card;
    }

    /* ── Render three example cards ── */

    document.getElementById('mount-starter').appendChild(createCard({
      title:     'Basic Plan',            // ← original plan, now properly structured
      price:     '$9.99',
      period:    '/month',
      priceNote: 'Billed monthly',
      desc:      'Everything you need to get started.',
      features: [
        { label: '1 GB Storage' },
        { label: 'Basic Support' },
        { label: 'All Core Features' },
        { label: 'Custom Domain',       included: false },
        { label: 'Analytics Dashboard', included: false },
      ],
      ctaLabel: 'Start Trial',
      ctaStyle: 'secondary',
      onCta: () => alert('Starting Basic trial…')
    }));

    document.getElementById('mount-pro').appendChild(createCard({
      title:     'Pro Plan',
      price:     '$29',
      period:    '/month',
      priceNote: 'Billed monthly',
      desc:      'For growing teams who need more.',
      badge:     'Most popular',
      featured:  true,
      features: [
        { label: '50 GB Storage' },
        { label: 'Priority Support' },
        { label: 'All Core Features' },
        { label: 'Custom Domain' },
        { label: 'Analytics Dashboard' },
      ],
      ctaLabel: 'Start 14-day Trial',
      onCta: () => alert('Starting Pro trial…')
    }));

    document.getElementById('mount-enterprise').appendChild(createCard({
      title:     'Enterprise',
      price:     'Custom',
      priceNote: 'Volume pricing available',
      desc:      'Advanced security and compliance for large orgs.',
      features: [
        { label: 'Unlimited Storage' },
        { label: 'Dedicated Account Manager' },
        { label: 'SSO & SAML' },
        { label: 'SLA Guarantee' },
        { label: 'Audit Logs' },
      ],
      ctaLabel: 'Contact Sales',
      ctaStyle: 'secondary',
      onCta: () => alert('Opening sales contact…')
    }));