// Clean, smooth cursor - dot + trailing ring, hover expands
class SmoothCursor {
  constructor() {
    this.cursor = document.getElementById('cursor');
    this.dot = document.getElementById('cursor-dot');
    this.ring = document.getElementById('cursor-ring');
    if (!this.cursor) return;

    this.mx = window.innerWidth / 2;
    this.my = window.innerHeight / 2;
    this.rx = this.mx;
    this.ry = this.my;
    this.scale = 1;
    this.targetScale = 1;
    this.hovering = false;

    this.bind();
    this.loop();
  }

  bind() {
    window.addEventListener('mousemove', (e) => {
      this.mx = e.clientX;
      this.my = e.clientY;
    }, { passive: true });

    window.addEventListener('mousedown', () => { this.targetScale = 0.7; });
    window.addEventListener('mouseup', () => { this.targetScale = this.hovering ? 2 : 1; });

    const selector = 'a, button, input, textarea, [data-hover], .bento, .project-card, .trophy-card, .cert-card, iconify-icon';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest && e.target.closest(selector)) {
        this.hovering = true;
        this.targetScale = 2;
        this.cursor.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest && e.target.closest(selector)) {
        this.hovering = false;
        this.targetScale = 1;
        this.cursor.classList.remove('hover');
      }
    });
  }

  loop() {
    this.rx += (this.mx - this.rx) * 0.18;
    this.ry += (this.my - this.ry) * 0.18;
    this.scale += (this.targetScale - this.scale) * 0.15;

    if (this.dot) this.dot.style.transform = `translate3d(${this.mx}px, ${this.my}px, 0) translate(-50%, -50%)`;
    if (this.ring) this.ring.style.transform = `translate3d(${this.rx}px, ${this.ry}px, 0) translate(-50%, -50%) scale(${this.scale})`;

    requestAnimationFrame(() => this.loop());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.matchMedia('(min-width: 768px)').matches) new SmoothCursor();
});
