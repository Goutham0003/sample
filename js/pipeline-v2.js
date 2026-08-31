// Pipeline visualization module - Professional grade
class PipelineVisualizer {
  constructor(svgId, detailId) {
    this.svg = document.getElementById(svgId);
    this.detail = document.getElementById(detailId);
    this.NS = 'http://www.w3.org/2000/svg';
    this.nodeMap = {};
    this.selectedNode = null;
    
    if (this.svg) {
      this.init();
    }
  }

  init() {
    this.render();
    this.attachEventListeners();
    setTimeout(() => this.selectNode('adf'), 300);
  }

  render() {
    this.renderEdges();
    this.renderNodes();
  }

  renderEdges() {
    this.nodeMap = Object.fromEntries(PIPELINE_NODES.map(n => [n.id, n]));
    
    PIPELINE_EDGES.forEach((e, idx) => {
      const from = this.nodeMap[e.from];
      const to = this.nodeMap[e.to];
      
      if (!from || !to) return; // Skip invalid edges
      
      const startX = from.x + 80;
      const endX = to.x - 80;
      const y = from.y;
      
      // Smooth Bézier curve
      const path = document.createElementNS(this.NS, 'path');
      path.setAttribute('d', `M ${startX} ${y} C ${(startX+endX)/2} ${y}, ${(startX+endX)/2} ${y}, ${endX} ${y}`);
      path.setAttribute('class', 'edge');
      path.setAttribute('id', `edge-${idx}`);
      path.setAttribute('data-from', e.from);
      path.setAttribute('data-to', e.to);
      this.svg.appendChild(path);

      // Animated particles
      for (let p = 0; p < 3; p++) {
        const particle = document.createElementNS(this.NS, 'circle');
        particle.setAttribute('r', '3');
        particle.setAttribute('class', 'particle');
        particle.setAttribute('data-edge', idx);
        this.svg.appendChild(particle);
        this.animateParticle(particle, path, 3200, p * 1000 + idx * 200);
      }
    });
  }

  renderNodes() {
    PIPELINE_NODES.forEach(n => {
      const g = document.createElementNS(this.NS, 'g');
      g.setAttribute('class', 'node-group clickable');
      g.setAttribute('data-id', n.id);
      g.setAttribute('data-label', n.label);
      g.setAttribute('transform', `translate(${n.x - 70}, ${n.y - 40})`);

      // Node rectangle
      const rect = document.createElementNS(this.NS, 'rect');
      rect.setAttribute('width', '140');
      rect.setAttribute('height', '80');
      rect.setAttribute('rx', '14');
      rect.setAttribute('class', 'node-rect');
      g.appendChild(rect);

      // Icon
      const icon = document.createElementNS(this.NS, 'text');
      icon.setAttribute('x', '70');
      icon.setAttribute('y', '35');
      icon.setAttribute('text-anchor', 'middle');
      icon.setAttribute('fill', '#29B5E8');
      icon.setAttribute('font-family', 'Geist Mono, monospace');
      icon.setAttribute('font-size', '18');
      icon.setAttribute('font-weight', 'bold');
      icon.textContent = n.icon;
      g.appendChild(icon);

      // Label
      const label = document.createElementNS(this.NS, 'text');
      label.setAttribute('x', '70');
      label.setAttribute('y', '58');
      label.setAttribute('text-anchor', 'middle');
      label.setAttribute('fill', '#EDEDED');
      label.setAttribute('font-family', 'Geist Mono, monospace');
      label.setAttribute('font-size', '11');
      label.textContent = n.label;
      g.appendChild(label);

      g.addEventListener('click', () => this.selectNode(n.id));
      this.svg.appendChild(g);
    });
  }

  selectNode(id) {
    if (this.selectedNode === id) return; // No unnecessary re-renders
    
    document.querySelectorAll('#pipeline-svg .node-group').forEach(el => {
      el.classList.remove('active');
    });
    
    const el = document.querySelector(`#pipeline-svg .node-group[data-id="${id}"]`);
    if (el) {
      el.classList.add('active');
      this.selectedNode = id;
    }
    
    const n = this.nodeMap[id];
    if (!n || !n.detail) return;
    
    // Smooth detail update
    this.detail.style.opacity = '0';
    setTimeout(() => {
      this.detail.innerHTML = `
        <div class="font-display text-2xl font-bold text-lime mb-1">${n.detail.title}</div>
        <p class="text-muted leading-relaxed mb-3">${n.detail.desc}</p>
        <div class="flex flex-wrap gap-1.5">
          ${n.detail.tools.map(t => `<span class="chip-sm">${t}</span>`).join('')}
        </div>
      `;
      this.detail.style.opacity = '1';
    }, 150);
  }

  animateParticle(el, path, duration, delay) {
    const total = path.getTotalLength();
    let start = null;
    
    const frame = (ts) => {
      if (!start) start = ts + delay;
      const elapsed = (ts - start) % duration;
      
      if (elapsed < 0) {
        requestAnimationFrame(frame);
        return;
      }
      
      const progress = elapsed / duration;
      const point = path.getPointAtLength(progress * total);
      
      el.setAttribute('cx', point.x);
      el.setAttribute('cy', point.y);
      el.style.opacity = progress > 0.05 && progress < 0.95 ? 1 : 0;
      
      requestAnimationFrame(frame);
    };
    
    requestAnimationFrame(frame);
  }
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
  new PipelineVisualizer('pipeline-svg', 'pipeline-detail-content');
});
