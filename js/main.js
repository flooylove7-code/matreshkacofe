/* === МАТРЁШКА — main.js === */

/* --- SVG: МАТРЁШКА ЛОГОТИП --- */
const LOGO_SVG = `<svg viewBox="0 0 80 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M40 8C50 8 62 16 64 28C66 37 60 43 58 48C70 53 76 66 74 78C72 91 60 99 40 99C20 99 8 91 6 78C4 66 10 53 22 48C20 43 14 37 16 28C18 16 30 8 40 8Z" fill="#A8322A"/>
  <path d="M21 29C21 19 30 11 40 11C50 11 59 19 59 29L40 23Z" fill="#7A1F18"/>
  <ellipse cx="40" cy="31" rx="19" ry="17" fill="#FDDAB5"/>
  <circle cx="40" cy="11" r="6" fill="#D4A84B"/>
  <circle cx="40" cy="9" r="3.5" fill="#E8C97A"/>
  <circle cx="33" cy="29" r="2.5" fill="#3D2B1F"/>
  <circle cx="47" cy="29" r="2.5" fill="#3D2B1F"/>
  <circle cx="33.8" cy="28.2" r="1" fill="white"/>
  <circle cx="47.8" cy="28.2" r="1" fill="white"/>
  <circle cx="27" cy="34" r="4.5" fill="#F08080" opacity="0.45"/>
  <circle cx="53" cy="34" r="4.5" fill="#F08080" opacity="0.45"/>
  <path d="M35 37Q40 41 45 37" stroke="#5C3B1E" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <circle cx="40" cy="64" r="9" fill="#D4A84B"/>
  <circle cx="40" cy="55" r="5" fill="#D4A84B"/>
  <circle cx="40" cy="73" r="5" fill="#D4A84B"/>
  <circle cx="31" cy="64" r="5" fill="#D4A84B"/>
  <circle cx="49" cy="64" r="5" fill="#D4A84B"/>
  <circle cx="40" cy="64" r="5.5" fill="#A8322A"/>
  <rect x="31" y="77" width="16" height="11" rx="2" fill="rgba(255,255,255,0.88)"/>
  <path d="M47 80Q52 80 52 84Q52 88 47 88" fill="none" stroke="rgba(255,255,255,0.88)" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M35 76Q36.5 72 35 68" stroke="rgba(255,255,255,0.65)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <path d="M39 75Q40.5 71 39 67" stroke="rgba(255,255,255,0.65)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <path d="M43 76Q44.5 72 43 68" stroke="rgba(255,255,255,0.65)" stroke-width="1.5" fill="none" stroke-linecap="round"/>
  <circle cx="19" cy="70" r="4" fill="#D4A84B" opacity="0.75"/>
  <circle cx="61" cy="70" r="4" fill="#D4A84B" opacity="0.75"/>
  <circle cx="16" cy="81" r="3" fill="#D4A84B" opacity="0.55"/>
  <circle cx="64" cy="81" r="3" fill="#D4A84B" opacity="0.55"/>
</svg>`;

/* --- SVG: РАЗДЕЛИТЕЛЬ-РЯБИНА --- */
const DIVIDER_SVG = `<svg viewBox="0 0 760 56" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet">
  <line x1="0" y1="28" x2="270" y2="28" stroke="#D4A84B" stroke-width="1" opacity="0.45"/>
  <line x1="490" y1="28" x2="760" y2="28" stroke="#D4A84B" stroke-width="1" opacity="0.45"/>
  <g transform="translate(55,4)">
    <path d="M0 46 C28 35 58 20 100 10" stroke="#8B6914" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M18 40 C22 24 35 14 46 4" stroke="#8B6914" stroke-width="1.4" fill="none"/>
    <ellipse cx="35" cy="6" rx="9" ry="3.5" fill="#5E7A30" transform="rotate(-45 35 6)"/>
    <ellipse cx="44" cy="3" rx="9" ry="3" fill="#6A8A35" transform="rotate(-28 44 3)"/>
    <ellipse cx="26" cy="14" rx="8" ry="3" fill="#5E7A30" transform="rotate(-58 26 14)"/>
    <circle cx="38" cy="19" r="5.5" fill="#C0392B"/>
    <circle cx="47" cy="13" r="5" fill="#B83228"/>
    <circle cx="53" cy="21" r="5" fill="#C44B3E"/>
    <circle cx="44" cy="26" r="4.5" fill="#C0392B"/>
    <circle cx="56" cy="28" r="4.5" fill="#B83228"/>
    <path d="M56 28 C70 16 90 8 112 4" stroke="#8B6914" stroke-width="1.4" fill="none"/>
    <ellipse cx="82" cy="6" rx="9" ry="3.5" fill="#5E7A30" transform="rotate(-22 82 6)"/>
    <ellipse cx="96" cy="3" rx="9" ry="3" fill="#6A8A35" transform="rotate(-10 96 3)"/>
  </g>
  <g transform="translate(330,3)">
    <path d="M50 0 L100 26 L50 52 L0 26 Z" fill="none" stroke="#A8322A" stroke-width="1.5" opacity="0.55"/>
    <path d="M50 10 L90 26 L50 42 L10 26 Z" fill="rgba(212,168,75,0.18)"/>
    <circle cx="50" cy="26" r="9" fill="#A8322A"/>
    <circle cx="50" cy="26" r="4.5" fill="#D4A84B"/>
    <circle cx="50" cy="2" r="3.5" fill="#D4A84B"/>
    <circle cx="98" cy="26" r="3.5" fill="#D4A84B"/>
    <circle cx="50" cy="50" r="3.5" fill="#D4A84B"/>
    <circle cx="2" cy="26" r="3.5" fill="#D4A84B"/>
  </g>
  <g transform="translate(705,4) scale(-1,1)">
    <path d="M0 46 C28 35 58 20 100 10" stroke="#8B6914" stroke-width="2" fill="none" stroke-linecap="round"/>
    <path d="M18 40 C22 24 35 14 46 4" stroke="#8B6914" stroke-width="1.4" fill="none"/>
    <ellipse cx="35" cy="6" rx="9" ry="3.5" fill="#5E7A30" transform="rotate(-45 35 6)"/>
    <ellipse cx="44" cy="3" rx="9" ry="3" fill="#6A8A35" transform="rotate(-28 44 3)"/>
    <ellipse cx="26" cy="14" rx="8" ry="3" fill="#5E7A30" transform="rotate(-58 26 14)"/>
    <circle cx="38" cy="19" r="5.5" fill="#C0392B"/>
    <circle cx="47" cy="13" r="5" fill="#B83228"/>
    <circle cx="53" cy="21" r="5" fill="#C44B3E"/>
    <circle cx="44" cy="26" r="4.5" fill="#C0392B"/>
    <circle cx="56" cy="28" r="4.5" fill="#B83228"/>
    <path d="M56 28 C70 16 90 8 112 4" stroke="#8B6914" stroke-width="1.4" fill="none"/>
    <ellipse cx="82" cy="6" rx="9" ry="3.5" fill="#5E7A30" transform="rotate(-22 82 6)"/>
    <ellipse cx="96" cy="3" rx="9" ry="3" fill="#6A8A35" transform="rotate(-10 96 3)"/>
  </g>
</svg>`;

/* --- ИНИЦИАЛИЗАЦИЯ --- */
document.addEventListener('DOMContentLoaded', () => {
  insertLogos();
  insertDividers();
  initCursor();
  initNavbar();
  initMobileNav();
  initScrollAnimations();
  updateStatus();
  setActiveNavLink();
});

/* Вставка логотипов */
function insertLogos() {
  document.querySelectorAll('.logo-placeholder').forEach(el => {
    el.innerHTML = LOGO_SVG;
  });
}

/* Вставка разделителей-рябины */
function insertDividers() {
  document.querySelectorAll('.divider-placeholder').forEach(el => {
    el.innerHTML = DIVIDER_SVG;
  });
}

/* --- КАСТОМНЫЙ КУРСОР --- */
function initCursor() {
  const isTouchDevice = window.matchMedia('(hover: none)').matches
    || window.matchMedia('(pointer: coarse)').matches;
  if (isTouchDevice) return;

  document.body.style.cursor = 'none';
  const cur = document.querySelector('.cur');
  const dot = document.querySelector('.cur-dot');
  if (!cur || !dot) return;

  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  (function animate() {
    cx += (mx - cx) * 0.14;
    cy += (my - cy) * 0.14;
    cur.style.left = cx + 'px';
    cur.style.top  = cy + 'px';
    requestAnimationFrame(animate);
  })();

  const hoverTargets = 'a, button, .btn, .menu-item, .teaser-card, .review-card, .photo-card, .tab-btn, .constructor-section, .vac-card';
  document.querySelectorAll(hoverTargets).forEach(el => {
    el.addEventListener('mouseenter', () => cur.classList.add('hovered'));
    el.addEventListener('mouseleave', () => cur.classList.remove('hovered'));
  });
}

/* --- НАВИГАЦИЯ --- */
function initNavbar() {
  const nav    = document.getElementById('navbar');
  const hero   = document.getElementById('hero');
  if (!nav) return;

  function onScroll() {
    const scrolled = !hero || window.scrollY > 40;
    nav.classList.toggle('scrolled', scrolled);
    if (hero) {
      const heroBottom = hero.offsetTop + hero.offsetHeight;
      nav.classList.toggle('hero-mode', window.scrollY < heroBottom - 80);
    }
  }

  if (hero) nav.classList.add('hero-mode');
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --- МОБИЛЬНАЯ НАВИГАЦИЯ --- */
function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const mobile = document.getElementById('navMobile');
  if (!toggle || !mobile) return;

  toggle.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    toggle.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  });

  mobile.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobile.classList.remove('open');
      toggle.classList.remove('open');
    });
  });
}

/* --- SCROLL ANIMATIONS --- */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');
  if (!els.length) return;

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -48px 0px' });

  els.forEach(el => obs.observe(el));
}

/* --- СТАТУС РАБОТЫ --- */
function updateStatus() {
  const statusText = document.getElementById('status-text');
  const statusDot  = document.getElementById('status-dot');
  if (!statusText || !statusDot) return;

  const now = new Date();
  const day  = now.getDay();       // 0=вс, 6=сб
  const mins = now.getHours() * 60 + now.getMinutes();

  const isWeekend = day === 0 || day === 6;
  const openAt  = isWeekend ? 10 * 60 : 9 * 60;
  const closeAt = isWeekend ? 22 * 60 : 21 * 60;
  const isOpen  = mins >= openAt && mins < closeAt;

  if (isOpen) {
    const closeH = closeAt / 60;
    statusText.textContent = `Открыто · до ${closeH}:00`;
    statusDot.classList.remove('closed');
  } else {
    const nextDay = (day + 1) % 7;
    const nextIsWeekend = nextDay === 0 || nextDay === 6;
    const nextOpen = nextIsWeekend ? '10:00' : '09:00';
    statusText.textContent = mins < openAt
      ? `Закрыто · откроемся в ${isWeekend ? '10:00' : '09:00'}`
      : `Закрыто · завтра в ${nextOpen}`;
    statusDot.classList.add('closed');
  }
}

/* --- АКТИВНАЯ ССЫЛКА --- */
function setActiveNavLink() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
    const href = a.getAttribute('href');
    a.classList.toggle('active', href === page || (page === '' && href === 'index.html'));
  });
}

/* --- МЕНЮ: ТАБЫ --- */
(function menuTabs() {
  const btns = document.querySelectorAll('.tab-btn[data-target]');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      const offset = document.querySelector('.menu-tabs-wrap')?.offsetHeight || 0;
      const top = target.getBoundingClientRect().top + window.scrollY - 68 - offset - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  const sections = document.querySelectorAll('.menu-section[id]');
  if (!sections.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        btns.forEach(b => b.classList.toggle('active', b.dataset.target === e.target.id));
      }
    });
  }, { rootMargin: '-68px 0px -60% 0px', threshold: 0 });

  sections.forEach(s => observer.observe(s));
})();
