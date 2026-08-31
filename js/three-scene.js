// Hero Three.js scene: floating data-flow particle field reacting to mouse.

function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.z = 8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

  // --- particle field ---
  const N = 1200;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(N * 3);
  const colors = new Float32Array(N * 3);
  const cyan = new THREE.Color('#29B5E8');
  const lime = new THREE.Color('#C6F135');

  for (let i = 0; i < N; i++) {
    const r = 6 + Math.random() * 4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i*3]     = r * Math.sin(phi) * Math.cos(theta);
    positions[i*3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i*3 + 2] = r * Math.cos(phi) * 0.4;

    const c = Math.random() > 0.5 ? cyan : lime;
    colors[i*3]     = c.r;
    colors[i*3 + 1] = c.g;
    colors[i*3 + 2] = c.b;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  scene.add(points);

  // --- edges (thin lines) ---
  const lineGeo = new THREE.BufferGeometry();
  const linePositions = new Float32Array(60 * 3);
  for (let i = 0; i < 30; i++) {
    linePositions[i*6]     = (Math.random() - 0.5) * 12;
    linePositions[i*6 + 1] = (Math.random() - 0.5) * 8;
    linePositions[i*6 + 2] = (Math.random() - 0.5) * 4;
    linePositions[i*6 + 3] = linePositions[i*6]     + (Math.random() - 0.5) * 2;
    linePositions[i*6 + 4] = linePositions[i*6 + 1] + (Math.random() - 0.5) * 2;
    linePositions[i*6 + 5] = linePositions[i*6 + 2] + (Math.random() - 0.5) * 2;
  }
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: 0x29B5E8, transparent: true, opacity: 0.15 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  // --- mouse tracking ---
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  function tick() {
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.04;
    mouse.y += (mouse.ty - mouse.y) * 0.04;

    points.rotation.y = t * 0.05 + mouse.x * 0.3;
    points.rotation.x = mouse.y * 0.2;
    lines.rotation.y = -t * 0.03 + mouse.x * 0.2;
    lines.rotation.x = mouse.y * 0.15;

    renderer.render(scene, camera);
    requestAnimationFrame(tick);
  }
  resize();
  tick();
}
