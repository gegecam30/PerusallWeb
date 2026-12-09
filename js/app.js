/**
 * PEXREAD — controlador de la landing.
 * El contenido viene de config.js y se inserta siempre con textContent.
 */

document.addEventListener('DOMContentLoaded', () => {
  const state = { activePolicyIndex: 0 };

  const dom = {
    plansGrid: document.getElementById('pricing-grid'),
    planCommon: document.getElementById('plan-common'),
    paymentMethodsStrip: document.getElementById('payment-methods-strip'),
    capabilitiesGrid: document.getElementById('capabilities-grid'),
    policiesNav: document.getElementById('policies-tabs-nav'),
    policyCardContainer: document.getElementById('policy-card-view'),
    faqList: document.getElementById('faq-list'),
    particlesContainer: document.getElementById('particles'),
    typedText: document.getElementById('typed-text'),
    noteBlock: document.getElementById('note-block'),
    noteSound: document.getElementById('note-sound'),
    bgMusic: document.getElementById('bg-music'),
    musicBtn: document.getElementById('music-toggle'),
    musicIcon: document.getElementById('music-icon'),
    musicWrapper: document.querySelector('.music-wrapper'),
    couponModal: document.getElementById('coupon-modal'),
    btnCloseCoupon: document.getElementById('btn-close-coupon')
  };

  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    if (!reduceMotion) initParticles();
    initTypewriter();
    initMusic();
    initNoteBlock();
    renderBrandLinks();
    renderCapabilities();
    renderPlans();
    renderPaymentMethods();
    renderPoliciesTabs();
    renderPolicyCard(0);
    renderFAQs();
    initSupportBubble();
  }

  function renderBrandLinks() {
    document.querySelectorAll('.chrome-store-link').forEach(link => {
      link.href = CONFIG.brand.chromeStoreUrl;
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });
  }

  // ── Partículas de fondo ──
  function initParticles() {
    const container = dom.particlesContainer;
    if (!container) return;
    container.textContent = '';
    for (let i = 0; i < 22; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 3 + 2;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.animationDuration = `${Math.random() * 12 + 8}s`;
      p.style.animationDelay = `${Math.random() * 10}s`;
      container.appendChild(p);
    }
  }

  // ── Texto con efecto de encantamiento (fuente Galactic de Minecraft) ──
  function initTypewriter() {
    const el = dom.typedText;
    const MESSAGES = CONFIG.enchantMessages;
    if (!el || !MESSAGES || !MESSAGES.length) return;

    const ENCHANT = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

    // Con movimiento reducido: sin animación, solo el primer texto.
    if (reduceMotion) {
      const first = MESSAGES.find(m => m.lang !== 'enchant');
      if (first) el.textContent = first.text;
      return;
    }

    let msgIdx = 0;
    let charIdx = 0;

    function randEnchant(len) {
      let s = '';
      for (let i = 0; i < len; i++) s += ENCHANT[Math.floor(Math.random() * ENCHANT.length)];
      return s;
    }

    function typeNext() {
      const cur = MESSAGES[msgIdx];
      if (cur.lang === 'enchant') {
        glitchPhase();
        return;
      }
      if (charIdx <= cur.text.length) {
        el.textContent = cur.text.slice(0, charIdx);
        charIdx++;
        setTimeout(typeNext, charIdx < 5 ? 55 : 24);
      } else {
        setTimeout(erasePhase, 3500);
      }
    }

    function erasePhase() {
      if (charIdx > 0) {
        charIdx--;
        el.textContent = MESSAGES[msgIdx].text.slice(0, charIdx);
        setTimeout(erasePhase, 10);
      } else {
        msgIdx = (msgIdx + 1) % MESSAGES.length;
        charIdx = 0;
        setTimeout(typeNext, 300);
      }
    }

    function glitchPhase() {
      let rounds = 0;
      const max = 22, startLen = 45;
      el.classList.add('is-enchanting');

      (function tick() {
        rounds++;
        const len = Math.max(3, startLen - Math.floor(rounds * 1.8));
        el.textContent = randEnchant(len);
        if (rounds < max) {
          setTimeout(tick, 40 + rounds * 4);
        } else {
          el.textContent = '';
          el.classList.remove('is-enchanting');
          msgIdx = (msgIdx + 1) % MESSAGES.length;
          charIdx = 0;
          setTimeout(typeNext, 250);
        }
      })();
    }

    setTimeout(typeNext, 800);
  }

  // ── Música ambiental ──
  let isMusicPlaying = false;
  let userInteractedWithMusic = false;
  let isManuallyMuted = false;

  function toggleMusic(forcePlay = false) {
    const music = dom.bgMusic;
    const musicBtn = dom.musicBtn;
    if (!music || !musicBtn) return;

    if (isMusicPlaying && !forcePlay) {
      music.pause();
      if (dom.musicIcon) dom.musicIcon.textContent = '🔇';
      musicBtn.classList.remove('playing');
      if (dom.musicWrapper) dom.musicWrapper.classList.remove('is-active');
      isMusicPlaying = false;
      isManuallyMuted = true;
    } else {
      music.volume = 0.2;
      music.play().then(() => {
        if (dom.musicIcon) dom.musicIcon.textContent = '🔊';
        musicBtn.classList.add('playing');
        if (dom.musicWrapper) dom.musicWrapper.classList.add('is-active');
        isMusicPlaying = true;
        isManuallyMuted = false;
      }).catch(() => {});
    }
  }

  function initMusic() {
    const music = dom.bgMusic;
    const musicBtn = dom.musicBtn;
    if (!music || !musicBtn) return;

    music.volume = 0.2;

    musicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      userInteractedWithMusic = true;
      toggleMusic();
    });

    document.body.addEventListener('click', () => {
      if (!userInteractedWithMusic && !isMusicPlaying && !isManuallyMuted) {
        userInteractedWithMusic = true;
        toggleMusic(true);
      }
    }, { once: true });
  }

  // ── Burbuja de soporte (flotante, sobre el botón de música) ──
  function initSupportBubble() {
    const cfg = CONFIG.support || {};
    const channels = [
      { cls: 'whatsapp', icon: 'fa-brands fa-whatsapp', name: 'Grupo de WhatsApp', url: 'https://chat.whatsapp.com/L8FkTKsYhHQ2DMeQOAk0c5' },
      { cls: 'telegram', icon: 'fa-brands fa-telegram', name: 'Telegram', url: 'https://t.me/+kGDzj1dmtOs1MTdh' },
      { cls: 'discord', icon: 'fa-brands fa-discord', name: 'Discord', url: 'https://discord.gg/JPHfryuMeY' },
      { cls: 'instagram', icon: 'fa-brands fa-instagram', name: 'Instagram', url: 'https://www.instagram.com/pebotlnx/' }
    ];
    const wa = String(cfg.whatsapp || '').replace(/\D+/g, '');
    if (wa) channels.unshift({ cls: 'whatsapp', icon: 'fa-brands fa-whatsapp', name: 'WhatsApp directo', url: 'https://wa.me/' + wa });
    const mail = String(cfg.email || '').trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) {
      channels.push({ cls: 'mail', icon: 'fa-regular fa-envelope', name: 'Correo', url: 'mailto:' + mail, internal: true });
    }

    const root = document.createElement('div');
    root.className = 'support-bubble';

    const panel = document.createElement('div');
    panel.className = 'support-panel';
    panel.id = 'support-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Contacto y soporte');
    panel.hidden = true;

    const title = document.createElement('div');
    title.className = 'support-title';
    title.textContent = '¿Necesitas ayuda?';
    const sub = document.createElement('p');
    sub.className = 'support-sub';
    sub.textContent = 'Escríbenos por el canal que prefieras.';
    panel.append(title, sub);

    const list = document.createElement('ul');
    list.className = 'support-list';
    channels.forEach(ch => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.className = 'support-link support-' + ch.cls;
      a.href = ch.url;
      if (!ch.internal) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      const i = document.createElement('i');
      i.className = ch.icon;
      i.setAttribute('aria-hidden', 'true');
      const t = document.createElement('span');
      t.textContent = ch.name;
      a.append(i, t);
      li.appendChild(a);
      list.appendChild(li);
    });
    panel.appendChild(list);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'support-btn';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'support-panel');
    btn.setAttribute('aria-label', 'Soporte y contacto');
    const btnIcon = document.createElement('i');
    btnIcon.className = 'fa-solid fa-comment-dots';
    btnIcon.setAttribute('aria-hidden', 'true');
    btn.appendChild(btnIcon);

    const setOpen = (open) => {
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btnIcon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-comment-dots';
    };
    btn.addEventListener('click', () => setOpen(panel.hidden));
    // Interactuar con la burbuja no debe disparar el arranque de la música (listener global de clic).
    root.addEventListener('click', (e) => e.stopPropagation());
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !panel.hidden) { setOpen(false); btn.focus(); }
    });
    document.addEventListener('pointerdown', (e) => {
      if (!panel.hidden && !root.contains(e.target)) setOpen(false);
    });

    root.append(panel, btn);
    document.body.appendChild(root);
  }

  // ── Bloque musical (tono sube con cada clic; easter egg a los 50) ──
  function initNoteBlock() {
    const block = dom.noteBlock;
    const noteSound = dom.noteSound;
    if (!block || !noteSound) return;

    noteSound.volume = 0.5;
    noteSound.preservesPitch = false;
    if (noteSound.mozPreservesPitch !== undefined) noteSound.mozPreservesPitch = false;
    if (noteSound.webkitPreservesPitch !== undefined) noteSound.webkitPreservesPitch = false;

    let blockClicks = 0;

    block.addEventListener('click', (e) => {
      e.stopPropagation();
      blockClicks++;

      block.classList.remove('hit');
      void block.offsetWidth;
      block.classList.add('hit');

      noteSound.playbackRate = Math.min(1.0 + blockClicks * 0.05, 3.0);
      noteSound.currentTime = 0;
      noteSound.play().catch(() => {});

      if (blockClicks === 50) {
        if (dom.couponModal) dom.couponModal.classList.add('active');
        blockClicks = 0;
        noteSound.playbackRate = 1.0;
      }

      if (!isMusicPlaying && !isManuallyMuted) {
        userInteractedWithMusic = true;
        toggleMusic(true);
      }
    });

    if (dom.btnCloseCoupon && dom.couponModal) {
      dom.btnCloseCoupon.addEventListener('click', () => dom.couponModal.classList.remove('active'));
      dom.couponModal.addEventListener('click', (e) => {
        if (e.target === dom.couponModal) dom.couponModal.classList.remove('active');
      });
    }
  }

  // ── Capacidades ──
  function renderCapabilities() {
    if (!dom.capabilitiesGrid) return;
    dom.capabilitiesGrid.textContent = '';

    CONFIG.capabilities.forEach(cap => {
      const card = document.createElement('div');
      card.className = 'capability-card';

      const num = document.createElement('div');
      num.className = 'capability-number';
      num.textContent = cap.number;

      const title = document.createElement('h3');
      title.className = 'capability-title';
      title.textContent = cap.title;

      const desc = document.createElement('p');
      desc.className = 'capability-desc';
      desc.textContent = cap.description;

      card.append(num, title, desc);
      dom.capabilitiesGrid.appendChild(card);
    });
  }

  // ── Planes: el botón lleva a la página de compra con ?plan=<id> ──
  function buildPurchaseUrl(planId) {
    const u = new URL(CONFIG.purchase.url);
    u.searchParams.set('plan', planId);
    return u.toString();
  }

  function renderPlans() {
    if (!dom.plansGrid) return;
    dom.plansGrid.textContent = '';

    const currSymbol = CONFIG.currency.symbol;

    CONFIG.plans.forEach(plan => {
      const card = document.createElement('div');
      card.className = `minimal-plan-card${plan.isRecommended ? ' is-popular' : ''}`;

      const top = document.createElement('div');
      top.className = 'plan-top';

      const head = document.createElement('div');
      head.className = 'plan-block-icon-wrapper';

      if (plan.blockAsset) {
        const blockImg = document.createElement('img');
        blockImg.className = 'plan-block-img';
        blockImg.src = plan.blockAsset;
        blockImg.alt = '';
        head.appendChild(blockImg);
      }

      const tier = document.createElement('span');
      tier.className = 'plan-badge-tag';
      tier.textContent = plan.tier;
      head.appendChild(tier);

      if (plan.isRecommended) {
        const rec = document.createElement('span');
        rec.className = 'plan-badge-tag plan-badge-rec';
        rec.textContent = 'Recomendado';
        head.appendChild(rec);
      }

      const title = document.createElement('h3');
      title.className = 'plan-title';
      title.textContent = plan.name;

      const summary = document.createElement('p');
      summary.className = 'plan-summary-text';
      summary.textContent = plan.summary;

      const priceRow = document.createElement('div');
      priceRow.className = 'plan-price-row';

      const currencySpan = document.createElement('span');
      currencySpan.className = 'plan-currency';
      currencySpan.textContent = currSymbol;

      const amountSpan = document.createElement('span');
      amountSpan.className = 'plan-amount';
      amountSpan.textContent = plan.price;

      const periodSpan = document.createElement('span');
      periodSpan.className = 'plan-period-label';
      periodSpan.textContent = '/ 30 días';

      priceRow.append(currencySpan, amountSpan, periodSpan);

      const quota = document.createElement('div');
      quota.className = 'plan-quota';
      quota.textContent = `${plan.dailyUses} usos al día`;

      top.append(head, title, summary, priceRow, quota);
      card.appendChild(top);

      const featList = document.createElement('ul');
      featList.className = 'plan-features';

      plan.features.forEach(feat => {
        const row = document.createElement('li');
        row.className = `plan-feature-row${feat.included ? '' : ' excluded'}`;

        const icon = document.createElement('i');
        icon.className = `fa-solid ${feat.included ? 'fa-check' : 'fa-xmark'} feat-bullet`;
        icon.setAttribute('aria-hidden', 'true');

        const span = document.createElement('span');
        span.textContent = feat.text;

        row.append(icon, span);
        featList.appendChild(row);
      });

      card.appendChild(featList);

      const btn = document.createElement('a');
      btn.className = 'btn-card-action';
      btn.href = buildPurchaseUrl(plan.id);
      btn.textContent = plan.ctaText;
      card.appendChild(btn);

      dom.plansGrid.appendChild(card);
    });

    if (dom.planCommon) dom.planCommon.textContent = CONFIG.planCommon;
  }

  function renderPaymentMethods() {
    if (!dom.paymentMethodsStrip) return;
    dom.paymentMethodsStrip.textContent = '';

    const label = document.createElement('span');
    label.className = 'payment-footer-title';
    label.textContent = 'Medios de pago';
    dom.paymentMethodsStrip.appendChild(label);

    CONFIG.paymentMethods.forEach(method => {
      const chip = document.createElement('div');
      chip.className = 'payment-chip';

      if (method.asset) {
        const logoImg = document.createElement('img');
        logoImg.src = method.asset;
        logoImg.alt = '';
        logoImg.className = 'payment-chip-logo';
        chip.appendChild(logoImg);
      } else if (method.icon) {
        const icon = document.createElement('i');
        icon.className = `${method.icon} payment-chip-icon`;
        icon.setAttribute('aria-hidden', 'true');
        chip.appendChild(icon);
      }

      const text = document.createElement('span');
      text.className = 'payment-chip-name';
      text.textContent = method.name;

      const note = document.createElement('span');
      note.className = 'payment-chip-note';
      note.textContent = `(${method.note})`;

      chip.append(text, note);
      dom.paymentMethodsStrip.appendChild(chip);
    });

    if (CONFIG.paymentFootnote) {
      const foot = document.createElement('span');
      foot.className = 'payment-footnote';
      foot.textContent = CONFIG.paymentFootnote;
      dom.paymentMethodsStrip.appendChild(foot);
    }
  }

  // ── Términos, privacidad y ética (pestañas) ──
  function renderPoliciesTabs() {
    if (!dom.policiesNav) return;
    dom.policiesNav.textContent = '';

    CONFIG.policies.forEach((policy, idx) => {
      const tab = document.createElement('button');
      tab.className = `policy-tab-btn${idx === state.activePolicyIndex ? ' active' : ''}`;
      tab.type = 'button';
      tab.textContent = policy.title;

      tab.addEventListener('click', () => {
        state.activePolicyIndex = idx;
        renderPoliciesTabs();
        renderPolicyCard(idx);
      });

      dom.policiesNav.appendChild(tab);
    });
  }

  function renderPolicyCard(index) {
    if (!dom.policyCardContainer) return;
    dom.policyCardContainer.textContent = '';

    const policy = CONFIG.policies[index];
    if (!policy) return;

    const header = document.createElement('div');
    header.className = 'policy-card-header';

    const title = document.createElement('h3');
    title.className = 'policy-card-title';
    title.textContent = policy.title;

    const summary = document.createElement('p');
    summary.className = 'policy-card-summary';
    summary.textContent = policy.summary;

    header.append(title, summary);
    dom.policyCardContainer.appendChild(header);

    const clausesList = document.createElement('div');
    clausesList.className = 'policy-clauses-list';

    policy.sections.forEach(sec => {
      const clause = document.createElement('div');
      clause.className = 'clause-item';

      const h4 = document.createElement('h4');
      h4.textContent = sec.heading;

      const p = document.createElement('p');
      p.textContent = sec.body;

      clause.append(h4, p);
      clausesList.appendChild(clause);
    });

    dom.policyCardContainer.appendChild(clausesList);
  }

  // ── FAQ (acordeón) ──
  function renderFAQs() {
    if (!dom.faqList) return;
    dom.faqList.textContent = '';

    CONFIG.faqs.forEach((faq, index) => {
      const entry = document.createElement('div');
      entry.className = `faq-entry${index === 0 ? ' is-open' : ''}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'faq-trigger';
      trigger.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');

      const qText = document.createElement('span');
      qText.textContent = faq.q;

      const icon = document.createElement('i');
      icon.className = 'fa-solid fa-chevron-down faq-icon-arrow';
      icon.setAttribute('aria-hidden', 'true');

      trigger.append(qText, icon);

      const body = document.createElement('div');
      body.className = 'faq-body';
      body.textContent = faq.a;

      trigger.addEventListener('click', () => {
        const open = entry.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });

      entry.append(trigger, body);
      dom.faqList.appendChild(entry);
    });
  }

  init();
});
