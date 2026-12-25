(() => {
  const gate = document.getElementById('ageGate');
  const unlock = () => {
    try { sessionStorage.setItem('demoHubAgeOk', '1'); } catch (_) {}
    if (gate) gate.hidden = true;
  };
  try { if (sessionStorage.getItem('demoHubAgeOk') === '1' && gate) gate.hidden = true; } catch (_) {}
  document.getElementById('confirmAdult')?.addEventListener('click', unlock);
  document.getElementById('leaveSite')?.addEventListener('click', () => {
    if (gate) gate.innerHTML = '<div class="age-card"><h1>Restricted</h1><p>This page is only for visitors aged 18+.</p></div>';
  });

  const categories = [
    { name: 'Exclusive Desi Leaks', icon: '✦', note: '5 preview clips', start: 1 },
    { name: 'M0M_S0N', icon: '⌁', note: '5 preview clips', start: 6 },
    { name: 'BR0_SIS', icon: '◈', note: '5 preview clips', start: 11 },
    { name: 'Sleeping Spy', icon: '◎', note: '5 preview clips', start: 16 },
    { name: 'Cuckk-Fantasy', icon: '◇', note: '5 preview clips', start: 21 },
    { name: 'Special', icon: '✧', note: '5 preview clips', start: 26 }
  ];

  const demoGrid = document.getElementById('demoGrid');
  categories.forEach((cat, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'demo-card reveal';
    btn.style.transitionDelay = `${(idx % 3) * 60}ms`;
    btn.innerHTML = `
      <span class="demo-num">0${idx + 1}</span>
      <div>
        <div class="demo-icon">${cat.icon}</div>
        <div class="demo-title">${cat.name}</div>
        <div class="demo-sub">${cat.note}</div>
      </div>
      <div class="demo-foot"><span>Watch demos</span><span>↗</span></div>
    `;
    btn.addEventListener('click', () => openCategory(idx));
    demoGrid.appendChild(btn);
  });

  const catModal = document.getElementById('categoryModal');
  const catTitle = document.getElementById('categoryTitle');
  const videoGrid = document.getElementById('videoGrid');
  const playerModal = document.getElementById('playerModal');
  const player = document.getElementById('videoPlayer');
  const caption = document.getElementById('playerCaption');

  function openCategory(idx) {
    const cat = categories[idx];
    if (!cat) return;
    catTitle.textContent = cat.name;
    videoGrid.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const num = cat.start + i;
      const item = document.createElement('button');
      item.type = 'button';
      item.className = 'video-item';
      item.innerHTML = `
        <div class="video-thumb-wrap">
          <video src="video${num}.mp4" muted playsinline preload="metadata"></video>
          <span class="play-badge">▶</span>
        </div>
        <span class="clip-label">Clip 0${i + 1}</span>
      `;
      const v = item.querySelector('video');
      v.addEventListener('loadedmetadata', () => {
        try { v.currentTime = Math.min(0.3, v.duration / 4); } catch (_) {}
      }, { once: true });
      v.addEventListener('seeked', () => v.pause(), { once: true });
      item.addEventListener('click', () => openPlayer(num, `${cat.name} · Clip 0${i + 1}`));
      videoGrid.appendChild(item);
    }
    catModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeCategory() {
    catModal.classList.remove('open');
    if (!playerModal.classList.contains('open')) document.body.style.overflow = '';
  }

  async function openPlayer(num, label) {
    player.pause();
    player.src = `video${num}.mp4`;
    player.load();
    caption.textContent = label;
    playerModal.classList.add('open');
    document.body.style.overflow = 'hidden';
    try { await player.play(); } catch (_) {}
  }

  function closePlayer() {
    player.pause();
    player.removeAttribute('src');
    player.load();
    playerModal.classList.remove('open');
    document.body.style.overflow = catModal.classList.contains('open') ? 'hidden' : '';
  }

  document.getElementById('closeCategory')?.addEventListener('click', closeCategory);
  document.getElementById('closePlayer')?.addEventListener('click', closePlayer);
  catModal?.addEventListener('click', e => { if (e.target === catModal) closeCategory(); });
  playerModal?.addEventListener('click', e => { if (e.target === playerModal) closePlayer(); });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (playerModal.classList.contains('open')) closePlayer();
    else if (catModal.classList.contains('open')) closeCategory();
  });

  // Smooth scroll reveals
  const revealEls = document.querySelectorAll('.reveal, .join-strip');
  revealEls.forEach(el => el.classList.add('reveal'));
  document.body.classList.add('js-ready');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }
})();
