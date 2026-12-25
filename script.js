// Age confirmation
const ageGate = document.getElementById('ageGate');
const confirmed = sessionStorage.getItem('exclusiveMembershipAdultConfirmed') === 'yes';
if (confirmed) { ageGate.hidden = true; document.body.classList.remove('age-locked'); }
else { ageGate.hidden = false; document.body.classList.add('age-locked'); }
document.getElementById('confirmAdult').addEventListener('click', () => {
  sessionStorage.setItem('exclusiveMembershipAdultConfirmed', 'yes');
  ageGate.hidden = true; document.body.classList.remove('age-locked');
});
document.getElementById('leaveSite').addEventListener('click', () => {
  ageGate.innerHTML = '<div class="age-gate-card"><div class="age-gate-mark">18<span>+</span></div><h1>Access <i>restricted.</i></h1><p>This website is strictly for adults aged 18 and above. You cannot continue.</p></div>';
  document.body.classList.add('age-locked');
});

// In-page image/video viewer
const gallerySets = {
  sales: [
    ...['sale.png', 'sale2.png', 'sale3.png', 'sale4.png'].map((src, i) => ({ src, label: `MEMBER / ${String(i + 1).padStart(2, '0')}`, type: 'image' })),
    { src: 'sale.mp4', label: 'MEMBERSHIP VIDEO', type: 'video' }
  ]
};
let activeGallery = 'sales', activeIndex = 0, touchStartX = 0;
const lightbox = document.getElementById('lightbox');
const image = document.getElementById('lightboxImage');
const video = document.getElementById('lightboxVideo');
function showItem() {
  const item = gallerySets[activeGallery][activeIndex];
  video.pause(); video.removeAttribute('src'); video.load();
  if (item.type === 'video') {
    image.hidden = true; video.hidden = false; video.src = item.src; video.load();
    const attempt = video.play(); if (attempt && attempt.catch) attempt.catch(() => {});
  } else { video.hidden = true; image.hidden = false; image.src = item.src; image.alt = item.label; }
  document.getElementById('lightboxCaption').textContent = `${item.label} · ${activeIndex + 1} / ${gallerySets[activeGallery].length}`;
}
function openGallery(name, index) {
  activeGallery = name; activeIndex = index; showItem();
  lightbox.classList.add('open'); lightbox.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
}
function closeGallery() {
  video.pause(); video.removeAttribute('src'); video.load(); lightbox.classList.remove('open'); lightbox.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
}
function moveGallery(step) { const count = gallerySets[activeGallery].length; activeIndex = (activeIndex + step + count) % count; showItem(); }
document.querySelectorAll('.gallery-open').forEach(el => el.addEventListener('click', e => { e.preventDefault(); openGallery(el.dataset.gallery, Number(el.dataset.index)); }));
document.getElementById('lightboxClose').addEventListener('click', closeGallery);
document.getElementById('lightboxPrev').addEventListener('click', () => moveGallery(-1));
document.getElementById('lightboxNext').addEventListener('click', () => moveGallery(1));
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeGallery(); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeGallery();
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'ArrowLeft') moveGallery(-1); if (e.key === 'ArrowRight') moveGallery(1);
});
lightbox.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
lightbox.addEventListener('touchend', e => { const dx = e.changedTouches[0].screenX - touchStartX; if (Math.abs(dx) > 45) moveGallery(dx < 0 ? 1 : -1); }, { passive: true });
document.querySelectorAll('video').forEach(v => v.addEventListener('contextmenu', e => e.preventDefault()));


// Six premium demo categories, five videos per category (video1.mp4 to video30.mp4).
(() => {
  const categoryModal = document.getElementById('demoCategoryModal');
  const categoryTitle = document.getElementById('demoCategoryTitle');
  const categoryGrid = document.getElementById('demoVideoGrid');
  const categoryClose = document.getElementById('demoCategoryClose');
  const videoModal = document.getElementById('videoModal');
  const player = document.getElementById('previewVideo');
  const videoClose = document.getElementById('videoModalClose');
  const caption = document.getElementById('videoModalCaption');
  if (!categoryModal || !categoryGrid || !videoModal || !player || !categoryClose || !videoClose) return;

  const categories = [
    { name: 'EXCLUSIVE DESI LEAKS DEMO', start: 1 },
    { name: 'M0M_S0N DEMO', start: 6 },
    { name: 'BR0_SIS DEMO', start: 11 },
    { name: 'SLEEPING SPY DEMO', start: 16 },
    { name: 'CUCKK-FANTASY DEMO', start: 21 },
    { name: 'SPECIAL DEMO', start: 26 }
  ];

  let activeCategoryIndex = 0;
  const nextCategoryBtn = document.getElementById('demoNextCategory');

  function openCategory(index) {
    activeCategoryIndex = (index + categories.length) % categories.length;
    const category = categories[activeCategoryIndex];
    if (!category) return;
    categoryTitle.innerHTML = category.name.replace(' DEMO', ' <i>DEMO VIDEOS</i>');
    categoryGrid.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const number = category.start + i;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'video-tile';
      tile.setAttribute('aria-label', `Play demo video ${number}`);
      tile.innerHTML = `<video class="video-thumb" src="video${number}.mp4" muted playsinline preload="metadata"></video><span class="video-play">▶</span><span class="video-tile-label">CLIP ${String(i + 1).padStart(2, '0')} · SHORT PREVIEW</span>`;
      const thumb = tile.querySelector('video');
      thumb.addEventListener('loadedmetadata', () => {
        try { thumb.currentTime = Math.min(0.2, thumb.duration / 3); } catch (_) {}
      }, { once: true });
      thumb.addEventListener('seeked', () => thumb.pause(), { once: true });
      thumb.addEventListener('error', () => {
        tile.disabled = true;
        tile.innerHTML = `<div class="video-fallback"><b>CLIP ${String(i + 1).padStart(2, '0')}</b><span>Preview updating soon</span></div>`;
      }, { once: true });
      tile.addEventListener('click', () => {
        if (!tile.disabled) openPlayer(number, category.name);
      });
      categoryGrid.appendChild(tile);
    }
    categoryModal.classList.add('open');
    categoryModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  if (nextCategoryBtn) {
    nextCategoryBtn.addEventListener('click', () => {
      openCategory(activeCategoryIndex + 1);
    });
  }

  function closeCategory() {
    categoryModal.classList.remove('open');
    categoryModal.setAttribute('aria-hidden', 'true');
    if (!videoModal.classList.contains('open')) document.body.style.overflow = '';
  }

  async function openPlayer(number, category) {
    player.pause();
    player.src = `video${number}.mp4`;
    player.load();
    caption.textContent = `${category} · VIDEO ${String(number).padStart(2, '0')}`;
    videoModal.classList.add('open');
    videoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    try { await player.play(); } catch (_) {}
  }

  function closePlayer() {
    player.pause();
    player.removeAttribute('src');
    player.load();
    videoModal.classList.remove('open');
    videoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = categoryModal.classList.contains('open') ? 'hidden' : '';
  }

  document.querySelectorAll('[data-demo-category]').forEach(button => button.addEventListener('click', () => openCategory(Number(button.dataset.demoCategory))));
  categoryClose.addEventListener('click', closeCategory);
  categoryModal.addEventListener('click', event => { if (event.target === categoryModal) closeCategory(); });
  videoClose.addEventListener('click', closePlayer);
  videoModal.addEventListener('click', event => { if (event.target === videoModal) closePlayer(); });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (videoModal.classList.contains('open')) closePlayer();
    else if (categoryModal.classList.contains('open')) closeCategory();
  });
})();


// Scroll-triggered reveals work with touch scrolling on phones and normal scrolling on desktop.
(() => {
  const revealTargets = document.querySelectorAll(
    '.membership-main-card,.membership-benefit,.demo-category-button,.demo-membership-note,' +
    '.mega-collection-cta,.how-steps article,.sales-grid > *,.faq-list details,.membership-bottom-cta'
  );
  if (!revealTargets.length) return;
  revealTargets.forEach((el, index) => {
    el.classList.add('scroll-reveal');
    if (el.matches('.membership-benefit,.demo-category-button,.how-steps article')) {
      el.dataset.revealDelay = String(index % 4);
    }
  });
  document.body.classList.add('js-ready');
  if (!('IntersectionObserver' in window)) {
    revealTargets.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });
  revealTargets.forEach(el => revealObserver.observe(el));
})();
