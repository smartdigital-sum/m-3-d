/* ================================================
   LUMIÈRE — Tier 3 Premium Salon — script.js
   ================================================ */

'use strict';

function getContactValue(raw, type) {
  const value = String(raw || '');
  if (type === 'phone') {
    return value.replace(/^tel:/i, '').replace(/^https?:\/\/wa\.me\//i, '').replace(/\D/g, '');
  }
  if (type === 'email') {
    return value.replace(/^mailto:/i, '').trim();
  }
  return value.trim();
}

function openWhatsAppDraft(rawPhone, lines) {
  const phone = getContactValue(rawPhone, 'phone');
  if (!phone) return;
  const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
  window.open(`https://wa.me/${phone}?text=${text}`, '_blank', 'noopener');
}

/* ── DOM READY ── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCustomCursor();
  initPromoBanner();
  initNavbar();
  initFullscreenMenu();
  initSideNav();
  initHeroStatus();
  initScrollReveal();
  initStats();
  initBeforeAfterSliders();
  initGallery();
  initTestimonials();
  initPriceEstimator();
  initBookingWizard();
  initContactForm();
  initChat();
  initBackToTop();
  initMagneticButtons();
  initFooterNewsletter();
  initCountdown();
});

/* ================================================
   LOADER
   ================================================ */
function initLoader() {
  const loader   = document.getElementById('loader');
  const progress = document.getElementById('loaderProgress');
  if (!loader) return;

  // Animate bar to 100%
  requestAnimationFrame(() => {
    progress.style.width = '100%';
  });

  // Hide loader after animation
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2000);

  document.body.style.overflow = 'hidden';
}

/* ================================================
   CUSTOM CURSOR
   ================================================ */
function initCustomCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let rafId;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    rafId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverEls = 'a, button, label, .est-item, .wps-opt, .ts-slot, .gallery-item, .team-card, .member-card, .service-card, .ba-slider';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) document.body.classList.remove('cursor-hover');
  });

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    dot.style.opacity  = '0';
    ring.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity  = '1';
    ring.style.opacity = '1';
  });
}

/* ================================================
   PROMO BANNER + COUNTDOWN
   ================================================ */
function initPromoBanner() {
  const banner      = document.getElementById('promoBanner');
  const closeBtn    = document.getElementById('closeBanner');
  const navbar      = document.getElementById('navbar');
  if (!banner) return;

  closeBtn.addEventListener('click', () => {
    banner.classList.add('hidden');
    navbar.classList.add('banner-hidden');
    document.documentElement.style.setProperty('--banner-h', '0px');
  });
}

function initCountdown() {
  const hEl = document.getElementById('cd-h');
  const mEl = document.getElementById('cd-m');
  const sEl = document.getElementById('cd-s');
  if (!hEl) return;

  // Set end time: 6 hours from page load
  const end = Date.now() + 6 * 60 * 60 * 1000;

  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    hEl.textContent = String(h).padStart(2, '0');
    mEl.textContent = String(m).padStart(2, '0');
    sEl.textContent = String(s).padStart(2, '0');
    if (diff > 0) setTimeout(tick, 1000);
  }
  tick();
}

/* ================================================
   NAVBAR — scroll behaviour
   ================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = current;
  }, { passive: true });
}

/* ================================================
   FULLSCREEN MENU
   ================================================ */
function initFullscreenMenu() {
  const toggle   = document.getElementById('menuToggle');
  const fullMenu = document.getElementById('fullMenu');
  if (!toggle || !fullMenu) return;

  toggle.addEventListener('click', () => {
    const isOpen = fullMenu.classList.toggle('open');
    toggle.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  // Close on link click
  fullMenu.querySelectorAll('.fm-link').forEach(link => {
    link.addEventListener('click', () => {
      fullMenu.classList.remove('open');
      toggle.classList.remove('open');
      document.body.classList.remove('menu-open');
    });
  });

  // Close on Escape
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && fullMenu.classList.contains('open')) {
      fullMenu.classList.remove('open');
      toggle.classList.remove('open');
      document.body.classList.remove('menu-open');
    }
  });
}

/* ================================================
   SIDE NAV DOTS — highlight active section
   ================================================ */
function initSideNav() {
  const dots    = document.querySelectorAll('.side-dot');
  const sections = document.querySelectorAll('section[id], div[id]');
  if (!dots.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        dots.forEach(d => d.classList.remove('active'));
        const active = document.querySelector(`.side-dot[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
}

/* ================================================
   HERO STATUS — open/closed based on real time
   ================================================ */
function initHeroStatus() {
  const dot  = document.getElementById('hsDot');
  const text = document.getElementById('hsText');
  if (!dot || !text) return;

  const now   = new Date();
  const day   = now.getDay(); // 0=Sun
  const hour  = now.getHours();

  let open = false;
  if (day >= 1 && day <= 6 && hour >= 9 && hour < 20) open = true; // Mon-Sat 9-20
  if (day === 0 && hour >= 10 && hour < 18) open = true;           // Sun 10-18

  if (open) {
    dot.classList.remove('closed');
    text.textContent = 'Open Now — Accepting same-day appointments';
  } else {
    dot.classList.add('closed');
    text.textContent = 'Currently Closed — Book for tomorrow';
  }
}

/* ================================================
   SCROLL REVEAL
   ================================================ */
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal-up, .reveal-fade');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('in-view'), Number(delay));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => observer.observe(el));
}

/* ================================================
   ANIMATED COUNTERS
   ================================================ */
function initStats() {
  const strip = document.getElementById('statsStrip');
  if (!strip) return;

  let triggered = false;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !triggered) {
      triggered = true;
      strip.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        const suffix = el.dataset.suffix || '';
        const duration = 2000;
        const step = 16;
        const increment = target / (duration / step);
        let current = 0;

        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current).toLocaleString() + suffix;
        }, step);
      });
    }
  }, { threshold: 0.5 });

  observer.observe(strip);
}

/* ================================================
   BEFORE / AFTER SLIDERS
   ================================================ */
function initBeforeAfterSliders() {
  document.querySelectorAll('.ba-slider').forEach(slider => {
    const afterEl  = slider.querySelector('.ba-after');
    const handleEl = slider.querySelector('.ba-handle');
    let dragging = false;

    function setPosition(x) {
      const rect = slider.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.min(95, Math.max(5, pct));
      afterEl.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      handleEl.style.left = pct + '%';
    }

    // Initialize at 50%
    afterEl.style.clipPath = 'inset(0 50% 0 0)';
    handleEl.style.left = '50%';

    // Mouse
    slider.addEventListener('mousedown', e => { dragging = true; setPosition(e.clientX); });
    window.addEventListener('mousemove', e => { if (dragging) setPosition(e.clientX); });
    window.addEventListener('mouseup',   () => { dragging = false; });

    // Touch
    slider.addEventListener('touchstart', e => { dragging = true; setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchmove',  e => { if (dragging) setPosition(e.touches[0].clientX); }, { passive: true });
    window.addEventListener('touchend',   () => { dragging = false; });
  });
}

/* ================================================
   GALLERY — Filter + Lightbox
   ================================================ */
function initGallery() {
  // Filter buttons
  const filterBtns = document.querySelectorAll('.gf-btn');
  const items       = document.querySelectorAll('.gallery-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;

      items.forEach(item => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
        if (match) {
          item.style.animation = 'none';
          requestAnimationFrame(() => {
            item.style.animation = '';
          });
        }
      });
    });
  });

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg    = document.getElementById('lbImage');
  const lbClose  = document.getElementById('lbClose');
  const lbPrev   = document.getElementById('lbPrev');
  const lbNext   = document.getElementById('lbNext');
  if (!lightbox) return;

  let currentIndex = 0;
  const getVisible = () => [...items].filter(i => !i.classList.contains('hidden'));

  function openLightbox(index) {
    const visible = getVisible();
    if (!visible[index]) return;
    currentIndex = index;
    const img = visible[index].querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  items.forEach((item, i) => {
    item.addEventListener('click', () => {
      const visible = getVisible();
      const visibleIndex = visible.indexOf(item);
      openLightbox(visibleIndex);
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

  lbPrev.addEventListener('click', () => {
    const len = getVisible().length;
    openLightbox((currentIndex - 1 + len) % len);
  });
  lbNext.addEventListener('click', () => {
    const len = getVisible().length;
    openLightbox((currentIndex + 1) % len);
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lbPrev.click();
    if (e.key === 'ArrowRight') lbNext.click();
  });
}

/* ================================================
   TESTIMONIALS CAROUSEL
   ================================================ */
function initTestimonials() {
  const slides   = document.querySelectorAll('.testi-slide');
  const dotsWrap = document.getElementById('tDots');
  const prevBtn  = document.getElementById('tPrev');
  const nextBtn  = document.getElementById('tNext');
  if (!slides.length) return;

  let current = 0;
  let autoTimer;

  // Build dots
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function goTo(index) {
    slides[current].classList.remove('active');
    dotsWrap.querySelectorAll('.testi-dot')[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dotsWrap.querySelectorAll('.testi-dot')[current].classList.add('active');
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); resetAuto(); });

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 5500);
  }
  resetAuto();
}

/* ================================================
   PRICE ESTIMATOR
   ================================================ */
function initPriceEstimator() {
  const checkboxes = document.querySelectorAll('.est-item input[type="checkbox"]');
  const listEl     = document.getElementById('estList');
  const totalEl    = document.getElementById('estTotal');
  const memberRow  = document.getElementById('estMemberRow');
  const savingsEl  = document.getElementById('estSavings');
  if (!checkboxes.length) return;

  function update() {
    let total = 0;
    const selected = [];

    checkboxes.forEach(cb => {
      if (cb.checked) {
        total += parseInt(cb.dataset.price);
        selected.push({ name: cb.dataset.name, price: parseInt(cb.dataset.price) });
      }
    });

    // Render list
    if (selected.length === 0) {
      listEl.innerHTML = '<p class="est-empty-msg">Select services on the left to begin building your experience...</p>';
    } else {
      listEl.innerHTML = selected.map(s =>
        `<div class="est-list-item"><span>${s.name}</span><span>$${s.price}</span></div>`
      ).join('');
    }

    // Animate total
    animateNumber(totalEl, total);

    // Member savings (20% Gold)
    if (total > 0) {
      const savings = Math.round(total * 0.2);
      savingsEl.textContent = '$' + savings;
      memberRow.style.display = 'flex';
    } else {
      memberRow.style.display = 'none';
    }
  }

  function animateNumber(el, target) {
    const current = parseInt(el.textContent.replace(/\D/g, '')) || 0;
    const diff = target - current;
    const steps = 20;
    const inc = diff / steps;
    let count = 0;
    const timer = setInterval(() => {
      count++;
      const val = Math.round(current + inc * count);
      el.textContent = '$' + val.toLocaleString();
      if (count >= steps) {
        el.textContent = '$' + target.toLocaleString();
        clearInterval(timer);
      }
    }, 20);
  }

  checkboxes.forEach(cb => cb.addEventListener('change', update));
}

/* ================================================
   BOOKING WIZARD
   ================================================ */
function initBookingWizard() {
  const state = { service: '', date: '', time: '', stylist: '' };
  let currentStep = 1;

  // Time slot selection
  document.querySelectorAll('.ts-slot:not(.ts-taken)').forEach(slot => {
    slot.addEventListener('click', () => {
      document.querySelectorAll('.ts-slot').forEach(s => s.classList.remove('selected'));
      slot.classList.add('selected');
      state.time = slot.dataset.time;
    });
  });

  // Next buttons
  document.querySelectorAll('.wNext').forEach(btn => {
    btn.addEventListener('click', () => {
      const from = parseInt(btn.dataset.from);

      // Validate step 1
      if (from === 1) {
        const selected = document.querySelector('input[name="wService"]:checked');
        if (!selected) { showToast('Please select a service to continue'); return; }
        state.service = selected.value;
      }

      // Validate step 2
      if (from === 2) {
        const dateVal = document.getElementById('wDate').value;
        if (!dateVal) { showToast('Please choose a preferred date'); return; }
        if (!state.time) { showToast('Please select a time slot'); return; }
        state.date    = dateVal;
        state.stylist = document.getElementById('wStylist').value;
      }

      goToStep(from + 1);
    });
  });

  // Prev buttons
  document.querySelectorAll('.wPrev').forEach(btn => {
    btn.addEventListener('click', () => {
      const from = parseInt(btn.dataset.from);
      goToStep(from - 1);
    });
  });

  // Submit
  const submitBtn = document.getElementById('wSubmit');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const first = document.getElementById('wFirst').value.trim();
      const last  = document.getElementById('wLast').value.trim();
      const email = document.getElementById('wEmail').value.trim();

      if (!first || !last) { showToast('Please enter your name'); return; }
      if (!email || !email.includes('@')) { showToast('Please enter a valid email address'); return; }

      // Build booking summary
      const dateStr = state.date ? new Date(state.date + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '';
      const summary = document.getElementById('bSummary');
      summary.innerHTML = `
        <strong>Service:</strong> ${state.service}<br>
        <strong>Date:</strong> ${dateStr}<br>
        <strong>Time:</strong> ${state.time}<br>
        ${state.stylist ? `<strong>Stylist:</strong> ${state.stylist}<br>` : ''}
        <strong>Name:</strong> ${first} ${last}<br>
        <strong>Email:</strong> ${email}<br>
        <span style="display:block;margin-top:0.75rem;color:var(--text-muted)">A WhatsApp booking draft has been opened with these details. Send it to complete your request.</span>
      `;

      openWhatsAppDraft(
        document.querySelector('.nav-phone')?.getAttribute('href'),
        [
          'Hello LUMIÈRE Concierge,',
          '',
          'I would like to request a premium booking.',
          `Service: ${state.service}`,
          `Preferred Date: ${dateStr}`,
          `Preferred Time: ${state.time}`,
          state.stylist ? `Preferred Stylist: ${state.stylist}` : '',
          `Name: ${first} ${last}`,
          `Email: ${email}`,
          document.getElementById('wPhone')?.value.trim() ? `Phone: ${document.getElementById('wPhone').value.trim()}` : '',
          document.getElementById('wNotes')?.value.trim() ? `Special Requests: ${document.getElementById('wNotes').value.trim()}` : '',
          document.getElementById('wNewsletter')?.checked ? 'Newsletter: Yes' : 'Newsletter: No'
        ]
      );

      goToStep(4);
    });
  }

  function goToStep(step) {
    // Panels
    document.querySelectorAll('.wizard-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(`wPanel${step}`);
    if (panel) panel.classList.add('active');

    // Step indicators
    document.querySelectorAll('.ws-step').forEach(s => {
      const n = parseInt(s.dataset.step);
      s.classList.remove('active', 'done');
      if (n < step) s.classList.add('done');
      if (n === step) s.classList.add('active');
    });

    // Connectors
    document.querySelectorAll('.ws-connector').forEach((c, i) => {
      c.classList.toggle('active', i + 1 < step);
    });

    currentStep = step;

    // Scroll wizard into view
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Set minimum date to today
  const dateInput = document.getElementById('wDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
  }
}

/* ================================================
   CONTACT FORM - WhatsApp Integration
   ================================================ */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const phone = document.getElementById('cfPhone').value.trim();
    const message = document.getElementById('cfMessage').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in required fields');
      return;
    }

    openWhatsAppDraft(
      document.querySelector('.nav-phone')?.getAttribute('href'),
      [
        'Hello LUMIÈRE Concierge,',
        '',
        'I would like to send an inquiry:',
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : '',
        `Message: ${message}`
      ]
    );

    form.reset();
    showToast('WhatsApp opened with your message!');
  });
}

/* ================================================
   TOAST NOTIFICATION
   ================================================ */
function showToast(message) {
  const existing = document.querySelector('.lumiere-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'lumiere-toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: var(--bg3);
    border: 1px solid var(--gold);
    color: var(--cream);
    padding: 0.85rem 1.5rem;
    border-radius: 2px;
    font-size: 0.82rem;
    letter-spacing: 0.04em;
    z-index: 9999;
    opacity: 0;
    transition: opacity 0.3s, transform 0.3s;
    white-space: nowrap;
    font-family: var(--font-body);
  `;
  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

/* ================================================
   AI CHAT WIDGET
   ================================================ */
function initChat() {
  const toggle  = document.getElementById('chatToggle');
  const box     = document.getElementById('chatBox');
  const form    = document.getElementById('chatForm');
  const input   = document.getElementById('chatInput');
  const messages = document.getElementById('chatMessages');
  const notif   = document.getElementById('chatNotif');
  const closeBtn = document.getElementById('chatClose');
  const openIcon = toggle?.querySelector('.chat-icon-open');
  const closeIcon = toggle?.querySelector('.chat-icon-close');
  if (!toggle) return;

  let isOpen = false;

  // Knowledge base for FAQ bot
  const kb = {
    'service|offer|available|menu': {
      reply: `We offer **6 signature experiences**: Hair Artistry, Spa & Wellness, Nail Artistry, Makeup Studio, Bridal Suite, and our exclusive VIP Experience. Use the <a href="#services" style="color:var(--gold)">Services section</a> to explore each in detail. ✨`
    },
    'price|cost|how much|charge|fee': {
      reply: `Our services start from $45 for a Paraffin Treatment, $65 for a Luxury Manicure, and $85 for a Signature Cut. You can build a custom quote in our <a href="#estimator" style="color:var(--gold)">Live Price Estimator</a>. 💰`
    },
    'book|appointment|reserve|schedule': {
      reply: `Booking is easy! Scroll down to our <a href="#booking" style="color:var(--gold)">Book Now</a> section where our 4-step wizard will guide you. You can choose your service, date, time slot, and stylist preference. 📅`
    },
    'member|membership|plan|subscription': {
      reply: `We have 3 tiers: **Silver ($49/mo)** with 10% off, **Gold ($129/mo)** with 20% off + monthly blowout & facial, and **Platinum ($299/mo)** with unlimited blowouts + private suite access. See all details in our <a href="#membership" style="color:var(--gold)">Membership section</a>. 👑`
    },
    'hour|open|close|time|when': {
      reply: `We're open **Monday–Saturday 9:00 AM – 8:00 PM** and **Sunday 10:00 AM – 6:00 PM**. Same-day bookings are available when slots are open! 🕒`
    },
    'location|address|where|find|direction': {
      reply: `LUMIÈRE is located at **123 Elegance Avenue, Beauty District, NY 10001**. We're in the heart of midtown — parking available on adjacent streets. 📍`
    },
    'hair|cut|color|balayage|keratin|highlight': {
      reply: `Our Hair Artistry menu includes Signature Cut & Style (from $85), Balayage & Highlights (from $180), Keratin Treatment (from $250), and Scalp Ritual (from $95). All services are performed by stylists trained in Paris and Milan. ✂️`
    },
    'facial|spa|massage|body|wellness': {
      reply: `Our Spa & Wellness services include Signature Facial (from $120), Hot Stone Massage (from $150), Body Polish & Wrap (from $130), and Aromatherapy (from $110). Pure restoration. 🌿`
    },
    'bridal|wedding|bride': {
      reply: `Our Bridal Suite is the most sought-after experience at LUMIÈRE! Full Bridal Package from $650, Trial Session from $180, and Bridal Party packages from $350/person. We also offer Day Coordination. Book well in advance! 💍`
    },
    'team|stylist|artist|who': {
      reply: `Our team is led by **Sarah Laurent** (Creative Director), **Emily Chen** (Lead Spa Therapist), **Maya Patel** (Nail Art Specialist), and **Isabella Rossi** (Senior Makeup Artist). Meet them all in the <a href="#team" style="color:var(--gold)">Our Team section</a>. 💫`
    },
    'cancel|reschedule|change': {
      reply: `We require 24 hours notice for cancellations or rescheduling. Members enjoy flexible same-day rescheduling. Please call us at +1 (234) 567-890 or email hello@lumieresalon.com. 📞`
    },
    'hello|hi|hey|good morning|good afternoon|greet': {
      reply: `Hello, gorgeous! 💛 Welcome to LUMIÈRE. I'm your personal beauty concierge. How can I make your day more beautiful today?`
    },
    'thank|thanks|great|perfect|wonderful': {
      reply: `You're so welcome! That's what we're here for. Is there anything else I can help you with? ✨`
    },
    'vip|private|exclusive|luxury': {
      reply: `Our VIP Experience is truly something special — a private suite, champagne service, and a full-day transformation by our most elite team. Half-Day from $450, Full-Day from $850. Truly unforgettable. 🥂`
    }
  };

  function getBotReply(msg) {
    const lower = msg.toLowerCase();
    for (const [pattern, data] of Object.entries(kb)) {
      const keys = pattern.split('|');
      if (keys.some(k => lower.includes(k))) return data.reply;
    }
    return `That's a great question! For detailed information, please contact us at <strong>hello@lumieresalon.com</strong> or call <strong>+1 (234) 567-890</strong> and our team will assist you personally. 💌`;
  }

  function appendMessage(text, isBot) {
    const quick = document.getElementById('chatQuick');
    if (quick) quick.remove();

    const el = document.createElement('div');
    el.className = `cm-msg ${isBot ? 'cm-bot' : 'cm-user'}`;
    el.innerHTML = `<p>${text}</p>`;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
  }

  function showTyping() {
    const el = document.createElement('div');
    el.className = 'cm-msg cm-bot cm-typing';
    el.id = 'typingIndicator';
    el.innerHTML = '<p>LUMIÈRE is typing…</p>';
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
  }

  function sendMessage(text) {
    if (!text.trim()) return;
    appendMessage(text, false);
    input.value = '';

    const typing = showTyping();
    setTimeout(() => {
      typing.remove();
      appendMessage(getBotReply(text), true);
    }, 900 + Math.random() * 600);
  }

  // Quick replies
  document.querySelectorAll('.cqr').forEach(btn => {
    btn.addEventListener('click', () => sendMessage(btn.dataset.msg));
  });

  // Form submit
  form.addEventListener('submit', e => {
    e.preventDefault();
    sendMessage(input.value);
  });

  // Toggle open/close
  toggle.addEventListener('click', () => {
    isOpen = !isOpen;
    box.style.display = isOpen ? 'flex' : 'none';
    openIcon.style.display  = isOpen ? 'none' : '';
    closeIcon.style.display = isOpen ? '' : 'none';
    if (notif) notif.style.display = 'none';
  });

  closeBtn.addEventListener('click', () => {
    isOpen = false;
    box.style.display = 'none';
    openIcon.style.display  = '';
    closeIcon.style.display = 'none';
  });

  // Auto-open after 8 seconds with notification
  setTimeout(() => {
    if (!isOpen && notif) {
      notif.style.display = 'flex';
      notif.textContent = '1';
    }
  }, 8000);
}

/* ================================================
   BACK TO TOP
   ================================================ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================
   MAGNETIC BUTTON EFFECT
   ================================================ */
function initMagneticButtons() {
  const btns = document.querySelectorAll('.btn-primary, .btn-ghost, .mc-btn');
  btns.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top  - rect.height / 2;
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* ================================================
   FOOTER NEWSLETTER - WhatsApp Integration
   ================================================ */
function initFooterNewsletter() {
  const form    = document.getElementById('footerNewsletter');
  const success = document.getElementById('fnSuccess');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('.fn-input');
    const email = input.value.trim();
    if (!email) return;
    
    openWhatsAppDraft(
      document.querySelector('.nav-phone')?.getAttribute('href'),
      [
        'Hello LUMIÈRE,',
        '',
        'I would like to subscribe to the newsletter:',
        `Email: ${email}`
      ]
    );

    input.value = '';
    success.style.display = 'block';
    setTimeout(() => { success.style.display = 'none'; }, 4000);
  });
}

/* ================================================
   SMOOTH SCROLL for anchor links
   ================================================ */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = document.getElementById('navbar')?.offsetHeight || 72;
    const bannerH = document.getElementById('promoBanner')?.classList.contains('hidden') ? 0 :
                    (document.getElementById('promoBanner')?.offsetHeight || 48);
    const top = target.getBoundingClientRect().top + window.scrollY - offset - bannerH - 16;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
});
