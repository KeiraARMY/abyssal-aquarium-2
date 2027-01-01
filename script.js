(() => {
  const progress = document.querySelector('.progress');
  const navToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');

  // Mobile navigation
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '關閉導覽選單' : '開啟導覽選單');
      navToggle.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.textContent = '☰';
    }));
  }

  // Reading progress indicator
  const updateProgress = () => {
    if (!progress) return;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const amount = total > 0 ? (window.scrollY / total) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, amount))}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Fade-in sections
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Depth explorer on the home page
  const depthSlider = document.querySelector('#depth-slider');
  if (depthSlider) {
    const output = document.querySelector('#depth-number');
    const zone = document.querySelector('#depth-zone');
    const note = document.querySelector('#depth-note');
    const sightings = document.querySelector('#depth-sightings');
    const updateDepth = () => {
      const depth = Number(depthSlider.value);
      let label, detail, fish = [];
      if (depth <= 200) {
        label = 'SUNLIGHT ZONE / 陽光層';
        detail = '陽光仍能抵達的海域，常見光合作用與豐富的表層生態。深海居民通常不會在這個深度長時間活動。';
      } else if (depth <= 1000) {
        label = 'TWILIGHT ZONE / 暮光層';
        detail = '光線逐漸衰弱，環境開始轉暗。管眼魚與部分毒蛇魚會在這類深度活動。';
        fish = ['管眼魚 BARRELEYE', '毒蛇魚 VIPERFISH'];
      } else if (depth <= 2000) {
        label = 'MIDNIGHT EDGE / 深暗交界';
        detail = '幾乎沒有陽光，生物仰賴特殊感官、發光構造與節省能量的策略生存。';
        fish = ['毒蛇魚 VIPERFISH', '部分鮟鱇魚 ANGLERFISH'];
      } else {
        label = 'ABYSSAL DARK / 深海黑暗';
        detail = '陽光無法抵達的深水環境。這裡的生物面對低溫、高壓與食物稀少等挑戰。';
        fish = ['部分鮟鱇魚 ANGLERFISH'];
      }
      output.textContent = `${depth.toLocaleString('en-US')} m`;
      zone.textContent = label;
      note.textContent = detail;
      sightings.innerHTML = fish.length ? fish.map(name => `<span class="sighting">${name}</span>`).join('') : '<span class="sighting">表層生態觀測區</span>';
    };
    depthSlider.addEventListener('input', updateDepth);
    updateDepth();
  }

  // Observation mode: reveals labels on the species illustration
  document.querySelectorAll('[data-observe-toggle]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = button.closest('.observe-panel');
      const list = panel?.querySelector('.annotation-list');
      if (!list) return;
      const expanded = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!expanded));
      button.textContent = expanded ? '啟動觀察模式 +' : '關閉觀察模式 −';
      list.classList.toggle('is-visible', !expanded);
      const art = document.querySelector('.species-hero .hero-visual');
      if (art) art.classList.toggle('observing', !expanded);
    });
  });
})();
