// LIVE SYSTEMS: terminal typing + neural net + tech orbit
// Innovative replacement for pipeline - shows FS + DE + ML/DL

/* ============ 1. LIVE TERMINAL ============ */
class LiveTerminal {
  constructor(el) {
    this.el = el;
    if (!this.el) return;

    this.snippets = [
      {
        lang: 'py',
        title: 'etl_pipeline.py',
        lines: [
          { t: 'from pyspark.sql import SparkSession', c: 'muted' },
          { t: 'from delta.tables import DeltaTable', c: 'muted' },
          { t: '', c: 'muted' },
          { t: 'spark = SparkSession.builder \\', c: 'text' },
          { t: '    .appName("bronze_to_silver") \\', c: 'text' },
          { t: '    .getOrCreate()', c: 'text' },
          { t: '', c: 'muted' },
          { t: 'df = spark.read.format("delta") \\', c: 'text' },
          { t: '    .load("/mnt/bronze/orders")', c: 'text' },
          { t: '', c: 'muted' },
          { t: 'clean = df.dropDuplicates(["order_id"])', c: 'lime' },
          { t: '  ✓ 1.2M rows processed · 4.2s', c: 'cyan' },
        ]
      },
      {
        lang: 'sql',
        title: 'medallion.sql',
        lines: [
          { t: '-- Snowflake: Gold layer aggregation', c: 'muted' },
          { t: 'CREATE OR REPLACE TABLE gold.daily_kpi AS', c: 'text' },
          { t: 'SELECT', c: 'lime' },
          { t: '  DATE_TRUNC(day, order_ts) AS d,', c: 'text' },
          { t: '  region,', c: 'text' },
          { t: '  SUM(revenue) AS total_revenue,', c: 'text' },
          { t: '  COUNT(DISTINCT customer_id) AS mau', c: 'text' },
          { t: 'FROM silver.orders', c: 'lime' },
          { t: 'WHERE order_ts >= CURRENT_DATE - 90', c: 'text' },
          { t: 'GROUP BY 1, 2;', c: 'text' },
          { t: '', c: 'muted' },
          { t: '  ✓ 340K rows · 1.8s · $0.02', c: 'cyan' },
        ]
      },
      {
        lang: 'py',
        title: 'model_train.py',
        lines: [
          { t: 'import torch', c: 'muted' },
          { t: 'import torch.nn as nn', c: 'muted' },
          { t: '', c: 'muted' },
          { t: 'class SentimentNet(nn.Module):', c: 'lime' },
          { t: '  def __init__(self):', c: 'text' },
          { t: '    super().__init__()', c: 'text' },
          { t: '    self.embed = nn.Embedding(30000, 128)', c: 'text' },
          { t: '    self.lstm  = nn.LSTM(128, 64)', c: 'text' },
          { t: '    self.fc    = nn.Linear(64, 3)', c: 'text' },
          { t: '', c: 'muted' },
          { t: 'model = SentimentNet().cuda()', c: 'lime' },
          { t: '  ✓ acc: 94.2% · f1: 0.91', c: 'cyan' },
        ]
      },
      {
        lang: 'tsx',
        title: 'Dashboard.tsx',
        lines: [
          { t: "import { useQuery } from '@tanstack/react-query';", c: 'muted' },
          { t: '', c: 'muted' },
          { t: 'export const Dashboard = () => {', c: 'lime' },
          { t: '  const { data } = useQuery({', c: 'text' },
          { t: '    queryKey: ["kpi"],', c: 'text' },
          { t: '    queryFn: fetchKpiMetrics,', c: 'text' },
          { t: '    staleTime: 60_000,', c: 'text' },
          { t: '  });', c: 'text' },
          { t: '', c: 'muted' },
          { t: '  return <MetricGrid data={data} />;', c: 'lime' },
          { t: '};', c: 'text' },
          { t: '  ✓ TTI 1.2s · Lighthouse 98', c: 'cyan' },
        ]
      },
    ];

    this.idx = 0;
    this.render();
  }

  colorMap(c) {
    return { muted: '#8A8A90', text: '#EDEDED', cyan: '#29B5E8', lime: '#C6F135' }[c] || '#EDEDED';
  }

  async render() {
    while (true) {
      const snip = this.snippets[this.idx];
      this.el.innerHTML = `
        <div class="terminal-header">
          <span class="dot" style="background:#FF5F56"></span>
          <span class="dot" style="background:#FFBD2E"></span>
          <span class="dot" style="background:#27C93F"></span>
          <span class="terminal-title">~ / ${snip.title}</span>
          <span class="terminal-lang">${snip.lang}</span>
        </div>
        <div class="terminal-body" id="term-body-${this.idx}"></div>
      `;
      const body = this.el.querySelector(`#term-body-${this.idx}`);
      for (const line of snip.lines) {
        const div = document.createElement('div');
        div.className = 'terminal-line';
        div.style.color = this.colorMap(line.c);
        body.appendChild(div);
        await this.type(div, line.t);
        await this.sleep(60);
      }
      await this.sleep(2400);
      this.idx = (this.idx + 1) % this.snippets.length;
    }
  }

  async type(el, text) {
    for (let i = 0; i < text.length; i++) {
      el.textContent = text.slice(0, i + 1);
      await this.sleep(text.length > 40 ? 10 : 18);
    }
  }

  sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
}

/* ============ 2. NEURAL NET VIZ ============ */
class NeuralNet {
  constructor(svg) {
    this.svg = svg;
    if (!this.svg) return;
    this.NS = 'http://www.w3.org/2000/svg';
    this.layers = [4, 6, 6, 3];
    this.nodes = [];
    this.edges = [];
    this.render();
    this.pulse();
  }

  render() {
    const w = 320, h = 260;
    this.svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const layerGap = w / (this.layers.length + 1);

    this.layers.forEach((count, li) => {
      const x = layerGap * (li + 1);
      const gap = h / (count + 1);
      const arr = [];
      for (let i = 0; i < count; i++) {
        const y = gap * (i + 1);
        arr.push({ x, y });
      }
      this.nodes.push(arr);
    });

    for (let li = 0; li < this.nodes.length - 1; li++) {
      this.nodes[li].forEach(a => {
        this.nodes[li + 1].forEach(b => {
          const line = document.createElementNS(this.NS, 'line');
          line.setAttribute('x1', a.x); line.setAttribute('y1', a.y);
          line.setAttribute('x2', b.x); line.setAttribute('y2', b.y);
          line.setAttribute('class', 'nn-edge');
          this.svg.appendChild(line);
          this.edges.push(line);
        });
      });
    }

    this.nodes.flat().forEach(n => {
      const c = document.createElementNS(this.NS, 'circle');
      c.setAttribute('cx', n.x); c.setAttribute('cy', n.y);
      c.setAttribute('r', 6);
      c.setAttribute('class', 'nn-node');
      this.svg.appendChild(c);
      n.el = c;
    });
  }

  pulse() {
    const flash = () => {
      this.edges.forEach(e => e.classList.remove('active'));
      this.nodes.flat().forEach(n => n.el.classList.remove('active'));

      const layerIdx = Math.floor(Math.random() * this.layers.length);
      this.nodes[layerIdx].forEach((n, i) => {
        setTimeout(() => n.el.classList.add('active'), i * 80);
      });

      const activeEdges = this.edges.filter(() => Math.random() > 0.6);
      activeEdges.forEach((e, i) => setTimeout(() => e.classList.add('active'), i * 30));

      setTimeout(flash, 1400);
    };
    flash();
  }
}

/* ============ 3. TECH ORBIT ============ */
class TechOrbit {
  constructor(container) {
    this.container = container;
    if (!this.container) return;
    this.techs = [
      { icon: 'logos:python', label: 'Python' },
      { icon: 'logos:react', label: 'React' },
      { icon: 'logos:snowflake-icon', label: 'Snowflake' },
      { icon: 'logos:tensorflow', label: 'TF' },
      { icon: 'logos:pytorch-icon', label: 'PyTorch' },
      { icon: 'logos:microsoft-azure', label: 'Azure' },
      { icon: 'logos:nodejs-icon', label: 'Node' },
      { icon: 'logos:docker-icon', label: 'Docker' },
    ];
    this.render();
  }

  render() {
    const n = this.techs.length;
    this.container.innerHTML = `<div class="orbit-core"><span>SDE<br/>+DE<br/>+ML</span></div>`;
    this.techs.forEach((t, i) => {
      const angle = (i / n) * Math.PI * 2;
      const orbit = document.createElement('div');
      orbit.className = 'orbit-item';
      orbit.style.setProperty('--angle', `${(i / n) * 360}deg`);
      orbit.style.setProperty('--delay', `${i * 0.15}s`);
      orbit.innerHTML = `<iconify-icon icon="${t.icon}"></iconify-icon><span>${t.label}</span>`;
      this.container.appendChild(orbit);
    });
  }
}

/* ============ init ============ */
document.addEventListener('DOMContentLoaded', () => {
  new LiveTerminal(document.getElementById('live-terminal'));
  new NeuralNet(document.getElementById('neural-svg'));
  new TechOrbit(document.getElementById('tech-orbit'));
});
