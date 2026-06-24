/* ============================================================
   Portfolio 2026 — Main JS
   ============================================================ */

// ── Fade-in on scroll ──────────────────────────────────────
const fadeObs = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); fadeObs.unobserve(e.target); }
  }),
  { threshold: 0.1 }
);
document.querySelectorAll('.fade-in').forEach(el => fadeObs.observe(el));

// ── Progress bar animation ─────────────────────────────────
const barObs = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.progress-fill').forEach(b => b.classList.add('animated'));
      barObs.unobserve(e.target);
    }
  }),
  { threshold: 0.3 }
);
document.querySelectorAll('.skills-grid').forEach(el => barObs.observe(el));

// ── Mobile menu ────────────────────────────────────────────
const menuBtn  = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
menuBtn?.addEventListener('click', () => {
  menuBtn.classList.toggle('open');
  navLinks?.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(a =>
  a.addEventListener('click', () => {
    menuBtn?.classList.remove('open');
    navLinks?.classList.remove('open');
  })
);

// ── Lightbox ───────────────────────────────────────────────
const lightbox    = document.querySelector('.lightbox');
const lightboxImg = lightbox?.querySelector('img');
const lightboxClose = lightbox?.querySelector('.lightbox-close');

const openLightbox = src => {
  if (!lightbox || !lightboxImg) return;
  lightboxImg.src = src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeLightbox = () => {
  lightbox?.classList.remove('open');
  document.body.style.overflow = '';
};

document.querySelectorAll('.browser-frame').forEach(frame => {
  frame.addEventListener('click', () => {
    const img = frame.querySelector('img');
    if (img) openLightbox(img.src);
  });
});
lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

// ── Project detail modal ───────────────────────────────────
const projects = {
  'work-01': {
    tag:   'UI DESIGN',
    title: 'プロフィールページ',
    desc:  'グラデーション背景とカードUIで構成した自己紹介プロフィールページ。プロフィール・趣味・好きな食べ物をセクション分けし、Claude Codeを活用して短時間で洗練されたデザインに仕上げました。',
    tech:  ['HTML', 'CSS', 'Claude Code'],
  },
  'work-02': {
    tag:   'WEB DESIGN',
    title: 'AI Developer ポートフォリオ',
    desc:  '「AI × Code」をテーマに掲げたポートフォリオサイトのヒーローセクション。Claude Codeを活用した開発スタンスを、洗練されたライトデザインとアクセントカラーで表現しました。',
    tech:  ['HTML', 'CSS', 'JavaScript', 'Claude Code'],
  },
  'work-03': {
    tag:   'DESIGN SYSTEM',
    title: 'デザインシステム構築',
    desc:  'ポートフォリオ全体を支えるデザインシステム「Clean Light Professional」。カラートークンとタイポグラフィスケールを体系化し、一貫性のあるUI設計を実現しました。',
    tech:  ['Design Tokens', 'CSS Custom Properties', 'Claude Code'],
  },
};

const overlay    = document.querySelector('.modal-overlay');
const modalTag   = overlay?.querySelector('.modal-tag');
const modalTitle = overlay?.querySelector('.modal-title');
const modalDesc  = overlay?.querySelector('.modal-desc');
const modalTech  = overlay?.querySelector('.modal-tech');
const closeBtn   = overlay?.querySelector('.modal-close');

const openModal = id => {
  const d = projects[id];
  if (!d || !overlay) return;
  modalTag.className     = 'work-tag modal-tag';
  modalTag.textContent   = d.tag;
  modalTitle.textContent = d.title;
  modalDesc.textContent  = d.desc;
  modalTech.innerHTML    = d.tech.map(t => `<span class="tag">${t}</span>`).join('');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
};
const closeModal = () => {
  overlay?.classList.remove('open');
  document.body.style.overflow = '';
};

document.querySelectorAll('[data-modal]').forEach(el =>
  el.addEventListener('click', () => openModal(el.dataset.modal))
);
closeBtn?.addEventListener('click', closeModal);
overlay?.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeLightbox(); closeModal(); }
});
