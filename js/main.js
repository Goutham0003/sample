// Main orchestration: preloader, cursor, scroll, injections, GSAP reveals.

gsap.registerPlugin(ScrollTrigger);

// -------------------- Lenis smooth scroll --------------------
let lenis;
if (typeof Lenis !== 'undefined') {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1.05 });
  function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
  requestAnimationFrame(raf);
  lenis.on('scroll', ScrollTrigger.update);
}

// -------------------- Preloader --------------------
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  const progressBar = document.getElementById('progress-bar');
  const progressNum = document.getElementById('progress-num');
  const bootLines = document.querySelectorAll('.boot-line');

  // Animate boot lines
  bootLines.forEach((line, i) => {
    gsap.to(line, {
      opacity: 1, x: 0, duration: 0.4,
      delay: parseFloat(line.dataset.delay) * 0.35,
      ease: 'power2.out'
    });
  });

  // Progress
  const counter = { v: 0 };
  gsap.to(counter, {
    v: 100,
    duration: 2.2,
    ease: 'power1.inOut',
    onUpdate: () => {
      progressBar.style.width = counter.v + '%';
      progressNum.textContent = String(Math.floor(counter.v)).padStart(3, '0');
    },
    onComplete: () => {
      gsap.to(preloader, {
        yPercent: -100,
        duration: 0.9,
        ease: 'expo.inOut',
        onComplete: () => {
          preloader.style.display = 'none';
          animateHero();
          initReveals();
          initCounters();
        }
      });
    }
  });
});

// -------------------- Hero animation --------------------
function animateHero() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero-title .split-word', {
    yPercent: 110,
    duration: 1.2,
    stagger: 0.12,
    ease: 'expo.out',
  }, 0);
  tl.from('.hero-fade', { opacity: 0, y: 20, duration: 1, stagger: 0.15 }, 0.4);
}

// -------------------- Scroll reveals --------------------
function initReveals() {
  gsap.utils.toArray('.reveal').forEach(el => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'expo.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
      },
    });
  });
}

// -------------------- Counters --------------------
function initCounters() {
  document.querySelectorAll('[data-counter]').forEach(el => {
    const target = parseInt(el.dataset.counter, 10);
    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 1.8, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.floor(obj.v); },
          onComplete: () => { el.textContent = target; }
        });
      }
    });
  });
}

// -------------------- Custom cursor + magnetic --------------------
(function cursorAndMagnet() {
  const cursor = document.getElementById('cursor');
  if (!cursor || window.matchMedia('(max-width: 768px)').matches) return;

  const state = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('mousemove', (e) => {
    state.tx = e.clientX - 12;
    state.ty = e.clientY - 12;
  });
  function loop() {
    state.x += (state.tx - state.x) * 0.18;
    state.y += (state.ty - state.y) * 0.18;
    cursor.style.transform = `translate(${state.x}px, ${state.y}px)`;
    requestAnimationFrame(loop);
  }
  loop();

  document.querySelectorAll('a, button, .bento, .project-card, .trophy-card, .magnetic').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('active'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
  });

  // magnetic buttons
  document.querySelectorAll('.magnetic').forEach(el => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.4, ease: 'power2.out' });
    });
    el.addEventListener('mouseleave', () => {
      gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
    });
  });
})();

// -------------------- Bento spotlight --------------------
document.querySelectorAll('.bento, .project-card').forEach(el => {
  el.addEventListener('mousemove', (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    el.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});

// -------------------- Navbar shrink --------------------
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 40) nav.classList.add('scrolled');
  else nav.classList.remove('scrolled');
});

// -------------------- Local clock --------------------
function updateClock() {
  const el = document.getElementById('local-time');
  if (!el) return;
  const now = new Date();
  const opts = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
  el.textContent = now.toLocaleTimeString('en-GB', opts) + ' IST';
}
setInterval(updateClock, 1000);
updateClock();

// -------------------- Inject Projects --------------------
(function injectProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = PROJECTS.map((p, i) => `
    <a href="${p.href}" target="_blank" rel="noopener" class="project-card group reveal" style="animation-delay:${i * 60}ms">
      <div class="project-thumb flex items-center justify-center relative">
        <div class="absolute inset-0 opacity-30 bg-gradient-to-br ${p.color === 'cyan' ? 'from-cyan/40 to-transparent' : 'from-lime/40 to-transparent'}"></div>
        <div class="relative font-serif italic text-5xl md:text-6xl ${p.color === 'cyan' ? 'text-cyan' : 'text-lime'} opacity-90">
          ${String(i + 1).padStart(2, '0')}
        </div>
        <div class="absolute top-3 right-3 font-mono text-[10px] uppercase tracking-widest text-muted">${p.tag}</div>
      </div>
      <div class="flex-1 flex flex-col">
        <div class="flex items-start justify-between gap-2 mb-2">
          <h3 class="font-display text-xl font-bold leading-tight">${p.title}</h3>
          <iconify-icon icon="lucide:arrow-up-right" class="text-muted group-hover:text-lime group-hover:-rotate-45 transition"></iconify-icon>
        </div>
        <p class="text-muted text-sm leading-relaxed flex-1">${p.tagline}</p>
        <div class="mt-3 font-mono text-[10px] uppercase tracking-widest ${p.color === 'cyan' ? 'text-cyan' : 'text-lime'}">${p.metrics}</div>
        <div class="mt-3 flex flex-wrap gap-1.5">
          ${p.stack.map(s => `<span class="chip-sm">${s}</span>`).join('')}
        </div>
      </div>
    </a>
  `).join('');
  initReveals();
})();

// -------------------- Inject Awards --------------------
(function injectAwards() {
  const grid = document.getElementById('awards-grid');
  if (!grid) return;
  grid.innerHTML = AWARDS.map((a, i) => `
    <div class="trophy-card reveal" style="animation-delay:${i * 80}ms">
      <div class="flex items-start justify-between mb-4">
        <div class="trophy-medal">${a.medal}</div>
        <div class="font-mono text-[10px] uppercase tracking-widest text-muted">${a.date}</div>
      </div>
      <h3 class="font-display text-lg font-bold leading-tight mb-1">${a.title}</h3>
      <div class="text-lime font-mono text-xs mb-2">${a.subtitle}</div>
      <div class="text-muted text-xs mb-3">${a.org}</div>
      <p class="text-sm text-text/80 leading-relaxed">${a.detail}</p>
    </div>
  `).join('');
  initReveals();
})();

// -------------------- Inject Certifications --------------------
(function injectCerts() {
  const grid = document.getElementById('certs-grid');
  if (!grid) return;
  grid.innerHTML = CERTS.map(c => `
    <div class="cert-card reveal">
      <iconify-icon icon="${c.icon}" class="text-3xl mb-3"></iconify-icon>
      <div>
        <div class="font-display text-sm font-bold leading-tight">${c.name}</div>
        <div class="text-muted text-xs mt-1">${c.org}</div>
        <div class="font-mono text-[10px] text-cyan mt-1">${c.year}</div>
      </div>
    </div>
  `).join('');
  initReveals();
})();

// -------------------- Inject Timeline --------------------
(function injectTimeline() {
  const wrap = document.getElementById('timeline');
  if (!wrap) return;
  wrap.innerHTML = TIMELINE.map(t => `
    <div class="timeline-item reveal">
      <div class="flex flex-wrap items-baseline gap-3 mb-2">
        <div class="font-mono text-[10px] uppercase tracking-widest ${t.accent === 'lime' ? 'text-lime' : 'text-cyan'}">${t.period}</div>
        ${t.current ? '<span class="inline-flex items-center gap-1 text-[10px] font-mono text-lime"><span class="w-1.5 h-1.5 bg-lime rounded-full animate-pulse-glow"></span> Current</span>' : ''}
        <div class="font-mono text-[10px] text-muted">· ${t.location}</div>
      </div>
      <h3 class="font-display text-2xl md:text-3xl font-bold leading-tight">${t.role}</h3>
      <div class="text-muted mb-3">${t.org}</div>
      <ul class="space-y-1.5 mb-4">
        ${t.highlights.map(h => `<li class="text-text/80 flex gap-2"><span class="${t.accent === 'lime' ? 'text-lime' : 'text-cyan'} flex-shrink-0">→</span><span>${h}</span></li>`).join('')}
      </ul>
      <div class="flex flex-wrap gap-1.5">
        ${t.stack.map(s => `<span class="chip-sm">${s}</span>`).join('')}
      </div>
    </div>
  `).join('');
  initReveals();
})();

// -------------------- Pipeline + Three --------------------
window.addEventListener('DOMContentLoaded', () => {
  buildPipeline();
  initThreeScene();
});

// -------------------- Contact form --------------------
document.getElementById('contact-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const subject = encodeURIComponent(`Portfolio contact from ${fd.get('name')}`);
  const body = encodeURIComponent(`From: ${fd.get('name')} <${fd.get('email')}>\n\n${fd.get('message')}`);
  window.location.href = `mailto:lmgoutham8@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById('form-status').classList.remove('hidden');
});

// -------------------- Konami easter egg --------------------
(function konami() {
  const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let idx = 0;
  document.addEventListener('keydown', (e) => {
    if (e.key === seq[idx]) {
      idx++;
      if (idx === seq.length) {
        idx = 0;
        showTerminal();
      }
    } else {
      idx = 0;
    }
  });
  function showTerminal() {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 z-[200] bg-bg/95 backdrop-blur-sm flex items-center justify-center p-6';
    overlay.innerHTML = `
      <div class="max-w-2xl w-full font-mono text-sm bg-surface border border-lime rounded-xl p-6 shadow-2xl shadow-lime/20">
        <div class="flex items-center justify-between mb-4 pb-3 border-b border-border">
          <span class="text-lime">goutham@bi3 : ~ $</span>
          <button onclick="this.closest('.fixed').remove()" class="text-muted hover:text-text">×</button>
        </div>
        <pre class="text-cyan whitespace-pre-wrap leading-relaxed">SELECT * FROM goutham;</pre>
        <pre class="text-text/90 mt-3 whitespace-pre-wrap leading-relaxed">
+--------+----------+-----------------+-----------+---------+
| id     | name     | role            | company   | prizes  |
+--------+----------+-----------------+-----------+---------+
| 001    | Goutham  | Data Engineer   | Bi3 Tech  |    4 🥇 |
+--------+----------+-----------------+-----------+---------+
1 row in set (0.03 sec)

<span class="text-lime">$ status: shipping pipelines · always learning · always available</span>
        </pre>
      </div>
    `;
    document.body.appendChild(overlay);
  }
})();
