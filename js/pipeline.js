// Interactive medallion pipeline: nodes, animated flow particles, click-to-detail.

function buildPipeline() {
  const svg = document.getElementById('pipeline-svg');
  const detail = document.getElementById('pipeline-detail-content');
  if (!svg) return;

  const NS = 'http://www.w3.org/2000/svg';
  const nodeMap = Object.fromEntries(PIPELINE_NODES.map(n => [n.id, n]));

  // --- edges ---
  PIPELINE_EDGES.forEach((e, idx) => {
    const from = nodeMap[e.from];
    const to = nodeMap[e.to];
    const startX = from.x + 80;
    const endX = to.x - 80;
    const y = from.y;
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', `M ${startX} ${y} C ${(startX+endX)/2} ${y}, ${(startX+endX)/2} ${y}, ${endX} ${y}`);
    path.setAttribute('class', 'edge');
    path.setAttribute('id', `edge-${idx}`);
    svg.appendChild(path);

    // particles along edge
    for (let p = 0; p < 3; p++) {
      const particle = document.createElementNS(NS, 'circle');
      particle.setAttribute('r', '3');
      particle.setAttribute('class', 'particle');
      svg.appendChild(particle);
      animateParticle(particle, path, 3200, p * 1000 + idx * 200);
    }
  });

  // --- nodes ---
  PIPELINE_NODES.forEach(n => {
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'node-group');
    g.setAttribute('data-id', n.id);
    g.setAttribute('transform', `translate(${n.x - 70}, ${n.y - 40})`);

    const rect = document.createElementNS(NS, 'rect');
    rect.setAttribute('width', '140');
    rect.setAttribute('height', '80');
    rect.setAttribute('rx', '14');
    rect.setAttribute('class', 'node-rect');
    g.appendChild(rect);

    const icon = document.createElementNS(NS, 'text');
    icon.setAttribute('x', '70');
    icon.setAttribute('y', '35');
    icon.setAttribute('text-anchor', 'middle');
    icon.setAttribute('fill', '#29B5E8');
    icon.setAttribute('font-family', 'Geist Mono, monospace');
    icon.setAttribute('font-size', '18');
    icon.setAttribute('font-weight', 'bold');
    icon.textContent = n.icon;
    g.appendChild(icon);

    const label = document.createElementNS(NS, 'text');
    label.setAttribute('x', '70');
    label.setAttribute('y', '58');
    label.setAttribute('text-anchor', 'middle');
    label.setAttribute('fill', '#EDEDED');
    label.setAttribute('font-family', 'Geist Mono, monospace');
    label.setAttribute('font-size', '11');
    label.textContent = n.label;
    g.appendChild(label);

    g.addEventListener('click', () => selectNode(n.id));
    svg.appendChild(g);
  });

  function selectNode(id) {
    document.querySelectorAll('#pipeline-svg .node-group').forEach(el => el.classList.remove('active'));
    const el = document.querySelector(`#pipeline-svg .node-group[data-id="${id}"]`);
    if (el) el.classList.add('active');
    const n = nodeMap[id];
    detail.innerHTML = `
      <div class="font-display text-2xl font-bold text-lime mb-1">${n.detail.title}</div>
      <p class="text-muted leading-relaxed mb-3">${n.detail.desc}</p>
      <div class="flex flex-wrap gap-1.5">
        ${n.detail.tools.map(t => `<span class="chip-sm">${t}</span>`).join('')}
      </div>
    `;
  }

  // auto-select first on load
  setTimeout(() => selectNode('adf'), 300);
}

function animateParticle(el, path, duration, delay) {
  const total = path.getTotalLength();
  let start = null;
  function frame(ts) {
    if (!start) start = ts + delay;
    const elapsed = (ts - start) % duration;
    if (elapsed < 0) { requestAnimationFrame(frame); return; }
    const progress = elapsed / duration;
    const point = path.getPointAtLength(progress * total);
    el.setAttribute('cx', point.x);
    el.setAttribute('cy', point.y);
    el.style.opacity = progress > 0.05 && progress < 0.95 ? 1 : 0;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
