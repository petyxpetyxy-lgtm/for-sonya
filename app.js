/* ============================================================
   FOR SONYA — hearts, warmth, tiny interactions
   ============================================================ */

(() => {
  'use strict';

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const HEART_PATH = 'M12 21C8.2 17.7 2 12.6 2 7.8 2 5 4.2 2.8 7 2.8c2 0 3.8 1.1 5 2.9 1.2-1.8 3-2.9 5-2.9 2.8 0 5 2.2 5 5 0 4.8-6.2 9.9-10 13.2z';

  const heartSvg = () =>
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_PATH}"/></svg>`;

  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------------- floating hearts ---------------- */

  function fillHearts(container, count, opts = {}) {
    if (!container) return;
    const palette = opts.colors || ['#e6a8b1', '#d98b98', '#c65d72', '#efc3c3'];

    // with reduced motion — scatter quiet static hearts instead
    if (reduced) {
      for (let i = 0; i < Math.ceil(count / 2); i++) {
        const el = document.createElement('span');
        el.className = 'fh fh-static';
        const size = rand(opts.min || 7, opts.max || 18);
        el.style.left = rand(3, 96).toFixed(2) + '%';
        el.style.top = rand(4, 86).toFixed(2) + '%';
        el.style.width = size.toFixed(1) + 'px';
        el.style.height = size.toFixed(1) + 'px';
        el.style.color = palette[Math.floor(Math.random() * palette.length)];
        el.style.setProperty('--o', rand(0.16, 0.36).toFixed(2));
        el.style.setProperty('--rot', rand(-22, 22).toFixed(0) + 'deg');
        el.innerHTML = heartSvg();
        container.appendChild(el);
      }
      return;
    }

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'fh';
      const size = rand(opts.min || 7, opts.max || 18);
      const dur = rand(opts.minDur || 13, opts.maxDur || 26);
      el.style.left = rand(2, 98).toFixed(2) + '%';
      el.style.width = size.toFixed(1) + 'px';
      el.style.height = size.toFixed(1) + 'px';
      el.style.color = palette[Math.floor(Math.random() * palette.length)];
      el.style.opacity = '0';
      el.style.setProperty('--o', rand(0.22, opts.maxOpacity || 0.55).toFixed(2));
      el.style.setProperty('--dx', rand(-36, 36).toFixed(0) + 'px');
      el.style.animationDuration = dur.toFixed(1) + 's';
      el.style.animationDelay = (-rand(0, dur)).toFixed(1) + 's';
      el.innerHTML = heartSvg();
      container.appendChild(el);
    }
  }

  fillHearts(document.getElementById('heroHearts'), 14, { min: 7, max: 19 });
  fillHearts(document.getElementById('finaleHearts'), 10, {
    min: 6, max: 15,
    colors: ['#e9a7a7', '#f3c4bd', '#d98b98', '#f7d6cd'],
    maxOpacity: 0.42
  });

  /* ---------------- reveal on scroll ---------------- */

  const revealItems = [...document.querySelectorAll('.reveal')];

  if ('IntersectionObserver' in window && !reduced) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach((el) => io.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('in'));
  }

  /* ---------------- heart burst ---------------- */

  function burstHearts(x, y, count = 22, power = 1) {
    if (reduced) return;
    const palette = ['#c65d72', '#d98b98', '#e8aab2', '#f1c9c4', '#b74f64'];

    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'burst-heart';
      const size = rand(8, 21);
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = x + 'px';
      el.style.top = y + 'px';
      el.style.color = palette[Math.floor(Math.random() * palette.length)];
      el.innerHTML = heartSvg();
      document.body.appendChild(el);

      const angle = rand(0, Math.PI * 2);
      const dist = rand(60, 230) * power;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - rand(20, 90);
      const rot = rand(-120, 120);
      const dur = rand(850, 1600);

      const anim = el.animate([
        { transform: 'translate(-50%, -50%) scale(.25) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx * 0.65}px), calc(-50% + ${dy * 0.8}px)) scale(1.05) rotate(${rot * 0.6}deg)`, opacity: 0.95, offset: 0.45 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.75) rotate(${rot}deg)`, opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(.16,.7,.3,1)' });

      anim.onfinish = () => el.remove();
    }
  }

  /* ---------------- hug button ---------------- */

  const hugBtn = document.getElementById('hugBtn');
  const hugNote = document.getElementById('hugNote');
  const notes = [
    'я рядом. крепко-крепко обнимаю.',
    'ещё крепче. и ещё немножко.',
    'ты справишься. я в тебя верю.',
    'я тебя очень люблю.'
  ];
  let hugCount = 0;

  hugBtn?.addEventListener('click', () => {
    const r = hugBtn.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    burstHearts(cx, cy, 26, 1.15);

    if (hugNote) {
      hugNote.textContent = notes[hugCount % notes.length];
      hugNote.classList.add('is-hugged');
      hugCount++;
    }
  });

  /* ---------------- cat ---------------- */

  const catCard = document.getElementById('catCard');
  const catTag = document.getElementById('catTag');
  let purrCount = 0;

  function purr() {
    if (!catCard) return;
    const r = catCard.getBoundingClientRect();
    burstHearts(r.left + r.width / 2, r.top + r.height * 0.36, 9, 0.7);
    catCard.classList.remove('purring');
    void catCard.offsetWidth;
    catCard.classList.add('purring');
    if (catTag) {
      catTag.textContent = ['муррр ♡', 'мур-мур-мур ♡', 'мррр… ♡'][purrCount % 3];
      purrCount++;
    }
  }

  catCard?.addEventListener('click', purr);
  catCard?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      purr();
    }
  });

  /* ---------------- portrait: tilt, parallax, hearts ---------------- */

  const portrait = document.getElementById('portrait');
  const frame = portrait?.querySelector('.portrait-frame');
  const portraitImg = portrait?.querySelector('img');

  if (portrait && frame && finePointer && !reduced) {
    portrait.addEventListener('pointermove', (e) => {
      const r = portrait.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', (nx * 5).toFixed(2) + 'deg');
      frame.style.setProperty('--rx', (ny * -4).toFixed(2) + 'deg');
    });

    portrait.addEventListener('pointerleave', () => {
      frame.style.setProperty('--ry', '0deg');
      frame.style.setProperty('--rx', '0deg');
    });
  }

  portrait?.addEventListener('click', (e) => {
    burstHearts(e.clientX, e.clientY, 6, 0.55);
  });

  if (portraitImg && !reduced) {
    let ticking = false;
    const updateImg = () => {
      ticking = false;
      const rect = portrait.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - vh / 2) / vh));
      portraitImg.style.setProperty('--imgY', (progress * -14).toFixed(1) + 'px');
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateImg);
      }
    }, { passive: true });
    updateImg();
  }

  /* ---------------- cursor glow ---------------- */

  const glow = document.getElementById('cursorGlow');

  if (glow && finePointer && !reduced) {
    let gx = -999, gy = -999, gtx = -999, gty = -999, gRaf = 0;

    const glowTick = () => {
      gx += (gtx - gx) * 0.14;
      gy += (gty - gy) * 0.14;
      glow.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
      if (Math.abs(gtx - gx) > 0.5 || Math.abs(gty - gy) > 0.5) {
        gRaf = requestAnimationFrame(glowTick);
      } else {
        gRaf = 0;
      }
    };

    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      gtx = e.clientX;
      gty = e.clientY;
      if (!gRaf) gRaf = requestAnimationFrame(glowTick);
    }, { passive: true });

    document.addEventListener('pointerleave', () => {
      glow.style.opacity = '0';
    });
    document.addEventListener('pointerenter', () => {
      glow.style.opacity = '1';
    });
  }

  /* ---------------- smooth anchor ---------------- */

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      const target = id && id.length > 1 ? document.querySelector(id) : null;
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    });
  });
})();
