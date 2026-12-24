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
  previews: [
    ...Array.from({ length: 5 }, (_, i) => ({ src: `screenshot${i + 1}.png`, label: `PREVIEW ${String(i + 1).padStart(2, '0')}`, type: 'image' })),
    { src: 'screenshot.mp4', label: 'VIDEO PREVIEW', type: 'video' }
  ],
  sales: [
    ...['sale.png', 'sale2.png', 'sale3.png', 'sale4.png'].map((src, i) => ({ src, label: `MEMBER / ${String(i + 1).padStart(2, '0')}`, type: 'image' })),
    { src: 'sale.mp4', label: 'MEMBERSHIP VIDEO', type: 'video' }
  ]
};
let activeGallery = 'previews', activeIndex = 0, touchStartX = 0;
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
