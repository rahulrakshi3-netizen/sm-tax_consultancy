/* ============================================================
   SM TAX CONSULTANCY v2 — script.js
   Features: loader, scroll progress, navbar, service interaction,
             counters, reveal, form validation, modal
   ============================================================ */

/* ── LOADER ───────────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  // Wait for line animation to finish (~2.5s) then fade out
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, 2600);
  document.body.style.overflow = 'hidden';
}

/* ── SCROLL PROGRESS ──────────────────────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = total > 0 ? (window.scrollY / total) * 100 + '%' : '0%';
  }, { passive: true });
}

/* ── NAVBAR ───────────────────────────────────────────────── */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('mobile-open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('mobile-open');
      });
    });
  }

  // Active link on scroll
  const sections = document.querySelectorAll('section[id]');
  const anchors  = document.querySelectorAll('.nav-links a[href^="#"]');
  if (sections.length && anchors.length) {
    window.addEventListener('scroll', () => {
      let cur = '';
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
      anchors.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === '#' + cur) a.classList.add('active');
      });
    }, { passive: true });
  }
}

/* ── REVEAL ON SCROLL ─────────────────────────────────────── */
function initReveal() {
  const els = document.querySelectorAll('.reveal, .reveal-l, .reveal-r');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.10, rootMargin: '0px 0px -36px 0px' });
  els.forEach(el => obs.observe(el));
}

/* ── COUNTER ANIMATION ────────────────────────────────────── */
function animateCounter(el, target, suffix) {
  const dur = 1800;
  const start = performance.now();
  function tick(now) {
    const t = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.floor(target * ease).toLocaleString() + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
function initCounters() {
  const els = document.querySelectorAll('[data-counter]');
  if (!els.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target, parseInt(e.target.dataset.counter), e.target.dataset.suffix || '');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
}

/* ── HERO SERVICE INTERACTION ─────────────────────────────── */
const SERVICE_DATA = {
  gst: {
    icon: '📋',
    name: 'GST Registration & Filings',
    detail: 'End-to-end GST support — registration, monthly/quarterly GSTR filings, annual returns, GST audits, and reconciliation with GSTR-2B. We ensure zero penalties.'
  },
  itr: {
    icon: '💰',
    name: 'Income Tax & TDS Refund',
    detail: 'Accurate ITR filing for salaried, freelancers, and businesses. TDS computation, Form 26AS reconciliation, refund tracking, and tax planning to maximize savings.'
  },
  bizreg: {
    icon: '🏢',
    name: 'Business Registration',
    detail: 'Partnership firm, sole proprietorship, and MSME/Udyam registration. Complete end-to-end support including documentation and regulatory filings.'
  },
  dsc: {
    icon: '🔏',
    name: 'DSC, PAN & TAN',
    detail: 'Digital Signature Certificates for individuals and businesses, PAN card applications, TAN registration — fast processing with minimal paperwork.'
  },
  loan: {
    icon: '📊',
    name: 'Loan Project Reports',
    detail: 'Professionally prepared project reports for MSME loans, business expansion loans, and working capital loans — banker-ready with financial projections.'
  },
  iec: {
    icon: '🌐',
    name: 'IEC Code & Labour Reg.',
    detail: 'Import Export Code registration for global trade. Labour law compliance, EPF/ESIC registration, and Udyam (MSME) registration for small businesses.'
  },
  pt: {
    icon: '👔',
    name: 'PT & EPF Services',
    detail: 'Professional Tax registration and monthly filings. EPF withdrawal assistance, EPF transfer claims, and ESIC compliance for employers across Karnataka.'
  },
  insurance: {
    icon: '🛡️',
    name: 'Insurance Advisory',
    detail: 'Comprehensive insurance planning — life, health, business liability — tailored to your financial goals and risk profile. Unbiased, client-first advice.'
  }
};

function initHeroServices() {
  const items = document.querySelectorAll('.hsp-item');
  const detail = document.getElementById('hsp-detail');
  if (!items.length || !detail) return;

  function showDetail(key) {
    const d = SERVICE_DATA[key];
    if (!d) return;
    detail.classList.remove('visible');
    setTimeout(() => {
      detail.querySelector('.hsp-detail-title').innerHTML = `<span>${d.icon}</span> ${d.name}`;
      detail.querySelector('.hsp-detail-body').textContent = d.detail;
      detail.classList.add('visible');
    }, 60);
  }

  items.forEach(item => {
    const key = item.dataset.key;
    item.addEventListener('click', () => {
      items.forEach(i => i.classList.remove('active'));
      item.classList.add('active');
      showDetail(key);
    });
    item.addEventListener('mouseenter', () => {
      showDetail(key);
    });
  });

  // Default: show first
  if (items[0]) {
    items[0].classList.add('active');
    showDetail(items[0].dataset.key);
  }
}

/* ── MODAL ────────────────────────────────────────────────── */
function initModal() {
  const overlay = document.getElementById('modal-overlay');
  if (!overlay) return;
  const openBtns = document.querySelectorAll('[data-modal="open"]');
  const closeBtn = overlay.querySelector('.modal-close');
  const close = () => { overlay.classList.remove('open'); document.body.style.overflow = ''; };
  openBtns.forEach(b => b.addEventListener('click', e => {
    e.preventDefault(); overlay.classList.add('open'); document.body.style.overflow = 'hidden';
  }));
  if (closeBtn) closeBtn.addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

/* ── FORM VALIDATION ──────────────────────────────────────── */
function validateField(group, input) {
  const val = input.value.trim();
  let ok = true; let msg = '';
  if (input.required && !val) { ok = false; msg = 'This field is required.'; }
  else if (input.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { ok = false; msg = 'Enter a valid email.'; }
  else if (input.type === 'tel' && val && !/^[\d\s+\-]{7,15}$/.test(val)) { ok = false; msg = 'Enter a valid phone number.'; }
  group.classList.toggle('error', !ok);
  const em = group.querySelector('.err-msg'); if (em) em.textContent = msg;
  return ok;
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const inputs = form.querySelectorAll('input, textarea, select');
  inputs.forEach(inp => {
    inp.addEventListener('blur', () => validateField(inp.closest('.form-group'), inp));
    inp.addEventListener('input', () => {
      if (inp.closest('.form-group').classList.contains('error'))
        validateField(inp.closest('.form-group'), inp);
    });
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    inputs.forEach(inp => { if (!validateField(inp.closest('.form-group'), inp)) valid = false; });
    if (valid) {
      form.style.display = 'none';
      const s = document.getElementById('form-success'); if (s) s.style.display = 'block';
    }
  });
}

function initModalForm() {
  const form = document.getElementById('modal-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input, select').forEach(inp => {
      if (!validateField(inp.closest('.form-group'), inp)) valid = false;
    });
    if (valid) {
      form.innerHTML = `<div style="text-align:center;padding:1.5rem 0">
        <div style="font-size:2.8rem;margin-bottom:0.75rem">✅</div>
        <h4 style="font-family:var(--ff-display);font-size:1.4rem;color:var(--navy);margin-bottom:0.4rem">Booking Confirmed!</h4>
        <p style="color:var(--text-muted);font-size:0.86rem">We'll reach out within 24 hours to confirm your slot.</p>
      </div>`;
    }
  });
}

/* ── INIT ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initScrollProgress();
  initNavbar();
  initReveal();
  initCounters();
  initHeroServices();
  initModal();
  initContactForm();
  initModalForm();
});